import keyboard
import pyautogui
import threading
import time

class DictationService:
    def __init__(self):
        self.is_listening = False
        self.hotkey = 'ctrl+shift+d'
        
    def start_service(self):
        """Starts the background hotkey listener."""
        keyboard.add_hotkey(self.hotkey, self._toggle_dictation)
        print(f"Dictation service started. Press {self.hotkey} to toggle.")
        
    def _toggle_dictation(self):
        if self.is_listening:
            self.stop_dictation()
        else:
            self.start_dictation()
            
    def start_dictation(self):
        self.is_listening = True
        print("Dictation started. Listening...")
        # In a full implementation, we'd trigger the VoiceEngine's speech-to-text stream here.
        # For now, we mock the dictation typing.
        threading.Thread(target=self._mock_dictation_typing).start()
        
    def stop_dictation(self):
        self.is_listening = False
        print("Dictation stopped.")
        
    def _mock_dictation_typing(self):
        """Mocks typing the recognized text."""
        time.sleep(1)
        mock_text = "This is a high-velocity dictated sentence bypassing the keyboard entirely."
        if self.is_listening:
            pyautogui.write(mock_text, interval=0.01)
            self.stop_dictation()

# Global instance
dictation_service = DictationService()
