import os
import urllib.request

def download_file(url, dest):
    if not os.path.exists(dest):
        print(f"Downloading {dest}...")
        try:
            urllib.request.urlretrieve(url, dest)
            print(f"Downloaded {dest}")
        except Exception as e:
            print(f"Failed to download {dest}: {e}")
    else:
        print(f"{dest} already exists.")

if __name__ == "__main__":
    download_file(
        "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files/kokoro-v0_19.onnx",
        "kokoro-v0_19.onnx"
    )
    download_file(
        "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files/voices.bin",
        "voices-v0_19.bin"
    )
