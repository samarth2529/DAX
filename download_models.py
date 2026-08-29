import os
import urllib.request

models_dir = r"d:\DAX\frontend\public\models"
os.makedirs(models_dir, exist_ok=True)

base_url = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/"

models = [
    "ssd_mobilenetv1_model-weights_manifest.json",
    "ssd_mobilenetv1_model-shard1",
    "ssd_mobilenetv1_model-shard2",
    "face_landmark_68_model-weights_manifest.json",
    "face_landmark_68_model-shard1",
    "face_recognition_model-weights_manifest.json",
    "face_recognition_model-shard1",
    "face_recognition_model-shard2",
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

print("All models downloaded successfully.")
