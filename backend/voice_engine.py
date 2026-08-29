import pyttsx3
import threading
import pythoncom

class VoiceEngine:
    def __init__(self):
        self.is_speaking = False
        self._engine = None

    def stop_speaking(self):
        """Immediately halts TTS generation (Barge-in Logic)."""
        if self._engine:
            try:
                self._engine.stop()
            except Exception:
                pass

    def speak_sync(self, text: str):
        """Synchronously speaks the given text, initializing engine per-thread for COM safety."""
        try:
            self.is_speaking = True
            # Initialize COM environment for this thread
            pythoncom.CoInitialize()
            
            # Initialize inside the thread to avoid Windows COM thread-safety crashes
            self._engine = pyttsx3.init()
            self._engine.setProperty('rate', 170)
            voices = self._engine.getProperty('voices')
            for voice in voices:
                if "David" in voice.name or "Mark" in voice.name:
                    self._engine.setProperty('voice', voice.id)
                    break
            
            self._engine.say(text)
            self._engine.runAndWait()
        except Exception as e:
            print(f"TTS Error: {e}")
        finally:
            self.is_speaking = False
            self._engine = None
            try:
                pythoncom.CoUninitialize()
            except Exception:
                pass

    def speak(self, text: str):
        """Asynchronously speaks the given text so it doesn't block the backend."""
        self.stop_speaking() # Barge-in: stop any current speech before starting new
        threading.Thread(target=self.speak_sync, args=(text,), daemon=True).start()

