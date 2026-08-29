import os
import urllib.request

models_dir = r"d:\DAX\frontend\public\models"
os.makedirs(models_dir, exist_ok=True)

base_url = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/"

models = [
    "tiny_face_detector_model-weights_manifest.json",
    "tiny_face_detector_model-shard1"
]

for model in models:
    url = base_url + model
    dest = os.path.join(models_dir, model)
    if not os.path.exists(dest):
        print(f"Downloading {model}...")
        try:
            urllib.request.urlretrieve(url, dest)
            print(f"Successfully downloaded {model}")
        except Exception as e:
            print(f"Failed to download {model}: {e}")
    else:
        print(f"{model} already exists.")

print("TinyFace models downloaded.")
