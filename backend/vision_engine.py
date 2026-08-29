import cv2
import pytesseract
import mss
import numpy as np
from PIL import Image
import os

class VisionEngine:
    def __init__(self):
        self.sct = mss.mss()
        # Ensure pytesseract can find the executable (Tesseract must be installed on the system)
        if os.name == 'nt':
            # Default path for Windows
            pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

    def capture_screen(self, filename="screenshot.png"):
        """Captures the primary monitor and saves to a file."""
        monitor = self.sct.monitors[1] # Primary monitor
        sct_img = self.sct.grab(monitor)
        
        # Convert to PIL Image and save
        img = Image.frombytes("RGB", sct_img.size, sct_img.bgra, "raw", "BGRX")
        img.save(filename)
        return filename

    def read_on_screen_text(self) -> str:
        """Captures the screen and extracts text using OCR."""
        filename = self.capture_screen("temp_ocr.png")
        try:
            text = pytesseract.image_to_string(Image.open(filename))
            return text.strip()
        except Exception as e:
            return f"OCR Engine Error: {e}"
        finally:
            if os.path.exists(filename):
                os.remove(filename)

    def analyze_webcam(self):
        """Captures a single frame from the default webcam."""
        try:
            cap = cv2.VideoCapture(0)
            if not cap.isOpened():
                return "Cannot access webcam."
            
            ret, frame = cap.read()
            cap.release()
            
            if ret:
                # Save or process frame
                cv2.imwrite("webcam_capture.jpg", frame)
                return "Successfully captured a frame from the webcam."
            else:
                return "Failed to read a frame from the webcam."
        except Exception as e:
            return f"Webcam error: {e}"

# Expose a global instance if needed, or instantiate per request
vision = VisionEngine()
