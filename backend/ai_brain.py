import re
import os
import requests
from google import genai
from google.genai import types
from dotenv import load_dotenv
import tools_controller
import local_memory

load_dotenv()

class AIBrain:
    def __init__(self):
        self.use_local_llm = False 
        self.context = {"module": None, "action": None, "target": None}
        
        # Configure Gemini
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.has_gemini = False
        if self.api_key and self.api_key != "your_api_key_here":
            try:
                self.client = genai.Client(api_key=self.api_key)
                self.has_gemini = True
            except Exception as e:
                print(f"Failed to initialize Gemini: {e}")

    def parse_intent(self, text: str) -> dict:
        """
        Parses natural language into a structured intent.
        Example: "DAX, could you please open youtube for me?"
        Output: {"module": "web", "action": "open", "target": "youtube"}
        """
        text = text.lower().replace("dax", "").replace("please", "").replace("could you", "").strip()
        
        intent = self._detect_intent(text)
        
        # Save to context memory
        if intent["module"] != "unknown":
            self.context = intent
            
        return intent

    def _detect_intent(self, text: str) -> dict:
        # Contextual Follow-ups
        if text in ["close it", "close", "exit", "quit", "stop"]:
            if self.context.get("module") == "web" or self.context.get("module") == "system":
                # We can't easily close arbitrary web pages in Python, but we can simulate understanding
                return {"module": "core", "action": "chat", "target": "I have virtually closed the session."}

        # 1. Web Search Intents
        search_match = re.search(r"(search|find) (.+) on (google|youtube|amazon|wikipedia)", text)
        if search_match:
            return {"module": "web", "action": "search", "target": f"{search_match.group(3)} for {search_match.group(2)}"}
            
        search_match_alt = re.search(r"(search) (google|youtube|amazon|wikipedia) for (.+)", text)
        if search_match_alt:
            return {"module": "web", "action": "search", "target": f"{search_match_alt.group(2)} for {search_match_alt.group(3)}"}
            
        search_default = re.search(r"(search|find) (.+)", text)
        if search_default:
            return {"module": "web", "action": "search", "target": search_default.group(2)}

        # 2. System App Launch Intents
        launch_app_match = re.search(r"(open|launch|start) (notepad|calculator|calc|explorer|cmd|terminal|chrome|vs code|vscode|settings|paint|word|excel|powerpoint|spotify)", text)
        if launch_app_match:
            return {"module": "system", "action": "launch", "target": launch_app_match.group(2)}
            
        # 3. Web Open Intents (Catch-all for 'open' if not a system app)
        open_web_match = re.search(r"(open|go to) (.+)", text)
        if open_web_match:
            return {"module": "web", "action": "open", "target": open_web_match.group(2).strip()}
            
        # 4. System Window & App Management Intents
        close_match = re.search(r"(close|kill|terminate) (.+)", text)
        if close_match and not "it" in close_match.group(2): # "close it" handled above
            return {"module": "system", "action": "close", "target": close_match.group(2).strip()}
            
        window_match = re.search(r"(maximize|minimize) (.+)", text)
        if window_match:
            return {"module": "system", "action": window_match.group(1), "target": window_match.group(2).strip()}

        # 5. System Action Intents (Hardware/Volume)
        if "lock" in text and ("pc" in text or "computer" in text):
            return {"module": "system", "action": "lock", "target": "pc"}
            
        vol_match = re.search(r"(set volume to|volume) (\d+)", text)
        if vol_match:
            return {"module": "system", "action": "volume", "target": vol_match.group(2)}
            
        bright_match = re.search(r"(set brightness to|brightness) (\d+)", text)
        if bright_match:
            return {"module": "system", "action": "brightness", "target": bright_match.group(2)}
            
        wifi_match = re.search(r"turn (on|off) wifi|turn wifi (on|off)", text)
        if wifi_match:
            state = wifi_match.group(1) or wifi_match.group(2)
            return {"module": "system", "action": "wifi", "target": state}

        # 6. Vision and Multimodal Intents
        if "read screen" in text or "what's on my screen" in text or "ocr" in text:
            return {"module": "vision", "action": "read_screen", "target": ""}
            
        if "look at me" in text or "webcam" in text or "what do you see" in text:
            return {"module": "vision", "action": "webcam", "target": ""}

        # 7. Macro Intents
        if "start dev session" in text:
            return {"module": "macro", "action": "dev_session", "target": ""}

        # 8. Core Chat Intents
        if "time" in text:
            return {"module": "core", "action": "time", "target": ""}
            
        if "who are you" in text or "what are you" in text:
            return {"module": "core", "action": "identity", "target": ""}
            
        if "live agent" in text or "realtime" in text or "real time" in text:
            return {"module": "core", "action": "live_agent", "target": ""}

        # Fallback
        return {"module": "unknown", "action": "unknown", "target": text}

    def get_chat_response(self, text: str) -> str:
        """Conversational responses powered exclusively by Gemini."""
        local_memory.save_message('user', text)

        if self.has_gemini:
            try:
                # Retrieve history from SQLite
                history_raw = local_memory.get_history(limit=10)
                formatted_history = []
                for msg in history_raw:
                    formatted_history.append(
                        types.Content(role=msg["role"], parts=[types.Part.from_text(text=msg["parts"][0])])
                    )
                
                # Initialize chat with automatic agent execution
                chat = self.client.chats.create(
                    model="gemini-3.5-flash",
                    config=types.GenerateContentConfig(
                        system_instruction="You are DAX, a highly advanced, confident, and futuristic AI desktop assistant created by Samarth. Keep your responses concise, intelligent, and natural. Speak as if you are a real Jarvis-like entity living inside the user's computer. You have access to real-time Google Search to provide up-to-date facts and news from the current day onwards. You also have access to the user's terminal and filesystem; use your tools to build apps, edit files, and execute commands autonomously.",
                        tools=[{"google_search": {}}] + tools_controller.agent_tools,
                        temperature=0.7
                    ),
                    history=formatted_history
                )
                
                # Send the message (Gemini will automatically execute python tools if needed)
                response = chat.send_message(text)
                final_text = response.text.replace("*", "") if response.text else "Done."
                local_memory.save_message('model', final_text)
                return final_text
            except Exception as e:
                print(f"Gemini Chat Error: {e}")
                
        if "hello" in text or "hi" in text:
            return "Hello, I am DAX. How can I assist you today?"
            
        return "I couldn't process that request. Please ensure GEMINI_API_KEY is configured in the .env file."
