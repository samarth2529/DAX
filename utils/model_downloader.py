import os
import urllib.request
import zipfile
import logging
from pathlib import Path

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ModelDownloader")

MODELS_DIR = Path("d:/DAX/models")
INSIGHTFACE_MODEL_URL = "https://github.com/deepinsight/insightface/releases/download/v0.7/buffalo_l.zip"

def download_and_extract_model():
    target_dir = MODELS_DIR / "buffalo_l"
    
    if target_dir.exists() and any(target_dir.iterdir()):
        logger.info(f"Models already exist in {target_dir}. Skipping download.")
        return
        
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    zip_path = MODELS_DIR / "buffalo_l.zip"
    
    logger.info("Downloading Buffalo_L models. This may take a moment (first run only)...")
    try:
        urllib.request.urlretrieve(INSIGHTFACE_MODEL_URL, zip_path)
        logger.info("Download complete. Extracting...")
        
        target_dir.mkdir(exist_ok=True)
        with zipfile.ZipFile(zip_path, 'r') as zip_ref:
            zip_ref.extractall(target_dir)
            
        zip_path.unlink()
        logger.info(f"Models successfully extracted to {target_dir}")
        
    except Exception as e:
        logger.error(f"Failed to download/extract models: {e}")
        raise e

if __name__ == "__main__":
    download_and_extract_model()
