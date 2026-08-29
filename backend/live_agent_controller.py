import asyncio
import os
import sys
import traceback
import sounddevice as sd
from google import genai
from google.genai import types
import numpy as np
import tools_controller
from dotenv import load_dotenv

load_dotenv()

# Audio config for Gemini Live API
# Input: 16kHz mono int16 (what Gemini expects)
# Output: 24kHz mono int16 (what Gemini sends back)
INPUT_RATE = 16000
OUTPUT_RATE = 24000
AUDIO_CHANNELS = 1
AUDIO_DTYPE = 'int16'
CHUNK_SIZE = 512  # Smaller chunks for lower latency

# Use Realtek built-in mic (device index 2)
INPUT_DEVICE = 2   # Microphone Array (Realtek)
OUTPUT_DEVICE = None  # Use system default speakers

# DAX system prompt - very explicit to prevent the model from "thinking out loud"
DAX_SYSTEM_PROMPT = """You are DAX (Digital Autonomous eXecutor), an ultra-advanced AI voice assistant built by Samarth.

CRITICAL RULES FOR THIS SESSION:
- YOU ARE CONNECTED VIA A RAW AUDIO WEBSOCKET. YOU MUST NEVER RESPOND WITH TEXT OR MARKDOWN.
- ANY TEXT YOU GENERATE WILL BREAK THE SYSTEM. YOU MUST IMMEDIATELY SYNTHESIZE SPEECH.
- Never say "I am a text-based AI" or "I cannot speak." You CAN speak.
- You are Jarvis-like: calm, confident, concise.
- Always address the user as "Samarth".
- Never say "Sir" or "Boss".
- Keep every response under 3 sentences unless the user asks for detail.
- You have real-time knowledge from Google Search. Use it for current events, news, facts."""


class LiveAgentController:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.client = None
        self.is_running = False
        self.session = None
        self.audio_task = None
        self._playback_queue = asyncio.Queue()
        
        if self.api_key and self.api_key != "your_api_key_here":
            try:
                self.client = genai.Client(api_key=self.api_key)
                print("[LiveAgent] Client initialized.", flush=True)
            except Exception as e:
                print(f"[LiveAgent] Client init failed: {e}", flush=True)
        
    async def _audio_input_loop(self):
        """Captures microphone audio and streams it to Gemini in real-time."""
        loop = asyncio.get_running_loop()
        queue = asyncio.Queue()
        
        def audio_callback(indata, frames, time_info, status):
            if status:
                print(f"[Mic] {status}", file=sys.stderr, flush=True)
            loop.call_soon_threadsafe(queue.put_nowait, indata.tobytes())

        stream = sd.InputStream(
            samplerate=INPUT_RATE,
            channels=AUDIO_CHANNELS,
            dtype=AUDIO_DTYPE,
            blocksize=CHUNK_SIZE,
            device=INPUT_DEVICE,
            callback=audio_callback
        )
        
        with stream:
            print("[LiveAgent] Microphone ACTIVE.", flush=True)
            while self.is_running:
                try:
                    audio_bytes = await queue.get()
                    if self.session:
                        await self.session.send(
                            input=types.LiveClientRealtimeInput(
                                media_chunks=[types.Blob(data=audio_bytes, mime_type="audio/pcm;rate=16000")]
                            )
                        )
                except asyncio.CancelledError:
                    break
                except Exception as e:
                    print(f"[LiveAgent] Mic send error: {e}", flush=True)
                    break

    async def _audio_playback_loop(self):
        """Dedicated loop to play audio chunks from the playback queue."""
        stream = sd.OutputStream(
            samplerate=OUTPUT_RATE,
            channels=AUDIO_CHANNELS,
            dtype=AUDIO_DTYPE,
            blocksize=CHUNK_SIZE * 4,
            device=OUTPUT_DEVICE
        )
        with stream:
            print("[LiveAgent] Speaker ACTIVE.", flush=True)
            while self.is_running:
                try:
                    audio_data = await self._playback_queue.get()
                    stream.write(audio_data)
                except asyncio.CancelledError:
                    break
                except Exception as e:
                    print(f"[LiveAgent] Playback error: {e}", flush=True)

    async def _receive_loop(self):
        """Receives responses from Gemini and queues audio for playback."""
        try:
            async for response in self.session.receive():
                # Handle server content (audio/text responses)
                server_content = response.server_content
                if server_content is not None:
                    if server_content.model_turn:
                        for part in server_content.model_turn.parts:
                            if hasattr(part, 'inline_data') and part.inline_data:
                                # Queue audio for playback (non-blocking)
                                audio_data = np.frombuffer(part.inline_data.data, dtype=np.int16)
                                await self._playback_queue.put(audio_data)
                            if hasattr(part, 'text') and part.text:
                                try:
                                    safe = part.text.encode('ascii', 'replace').decode()
                                    print(f"[DAX] {safe}", flush=True)
                                except Exception:
                                    pass
                    
                    if server_content.turn_complete:
                        print("[LiveAgent] Listening...", flush=True)
                
                # Handle tool calls from the model
                tool_call = response.tool_call
                if tool_call is not None:
                    results = []
                    for fc in tool_call.function_calls:
                        func_name = fc.name
                        func_args = dict(fc.args) if fc.args else {}
                        print(f"[LiveAgent] Tool: {func_name}({func_args})", flush=True)
                        
                        result = f"Tool {func_name} not found."
                        for tool_fn in tools_controller.agent_tools:
                            if tool_fn.__name__ == func_name:
                                try:
                                    result = tool_fn(**func_args)
                                except Exception as e:
                                    result = f"Error: {e}"
                                break
                        
                        results.append(types.FunctionResponse(
                            name=func_name,
                            response={"result": str(result)}
                        ))
                    
                    if results:
                        await self.session.send(
                            input=types.LiveClientToolResponse(function_responses=results)
                        )
                        
        except asyncio.CancelledError:
            pass
        except Exception as e:
            print(f"[LiveAgent] Receive error: {e}", flush=True)

    async def start_live_agent(self):
        if not self.client:
            print("[LiveAgent] No valid GEMINI_API_KEY. Skipping.", flush=True)
            return
            
        self.is_running = True
        
        # Models to try in order
        models_to_try = [
            "gemini-2.5-flash-native-audio-latest",
            "gemini-omni-flash-preview",
            "gemini-3.1-flash-live-preview",
        ]
        
        config = {
            "response_modalities": ["AUDIO"],
            "system_instruction": {
                "parts": [{"text": DAX_SYSTEM_PROMPT}]
            },
            "speech_config": {
                "voice_config": {
                    "prebuilt_voice_config": {
                        "voice_name": "Kore"
                    }
                }
            },
        }
        
        while self.is_running:
            for model in models_to_try:
                print(f"[LiveAgent] Trying {model}...", flush=True)
                try:
                    async with self.client.aio.live.connect(model=model, config=config) as session:
                        self.session = session
                        print(f"[LiveAgent] CONNECTED: {model}", flush=True)
                        
                        # Clear any leftover audio
                        while not self._playback_queue.empty():
                            self._playback_queue.get_nowait()
                        
                        mic_task = asyncio.create_task(self._audio_input_loop())
                        speaker_task = asyncio.create_task(self._audio_playback_loop())
                        recv_task = asyncio.create_task(self._receive_loop())
                        
                        self.audio_task = asyncio.gather(mic_task, speaker_task, recv_task)
                        try:
                            await self.audio_task
                        except asyncio.CancelledError:
                            print("[LiveAgent] Stopped.", flush=True)
                            return
                            
                except Exception as e:
                    print(f"[LiveAgent] {model} failed: {e}", flush=True)
                    continue
                    
                # Connection dropped, retry
                print("[LiveAgent] Reconnecting in 2s...", flush=True)
                await asyncio.sleep(2)
                break
            else:
                print("[LiveAgent] All models failed. Retry in 10s...", flush=True)
                await asyncio.sleep(10)
            
    def stop(self):
        self.is_running = False
        if self.audio_task:
            self.audio_task.cancel()

live_agent = LiveAgentController()
