import os
import requests
import urllib.parse
from datetime import datetime

def generate_image(prompt: str) -> str:
    """
    Generates an image based on a text prompt using Pollinations AI (free, no key required).
    Saves the image locally and returns the absolute path to the generated image.
    """
    try:
        encoded_prompt = urllib.parse.quote(prompt)
        url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=1024&height=1024&nologo=true"
        
        print(f"Generating image for prompt: '{prompt}'...")
        response = requests.get(url, timeout=30)
        
        if response.status_code == 200:
            # Create a media directory if it doesn't exist
            base_dir = os.path.dirname(os.path.abspath(__file__))
            media_dir = os.path.join(base_dir, "media_output")
            os.makedirs(media_dir, exist_ok=True)
            
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            file_name = f"gen_image_{timestamp}.jpg"
            file_path = os.path.join(media_dir, file_name)
            
            with open(file_path, "wb") as f:
                f.write(response.content)
                
            return f"Successfully generated image and saved to {file_path}"
        else:
            return f"Failed to generate image. HTTP Status: {response.status_code}"
    except Exception as e:
        return f"Error during image generation: {e}"
