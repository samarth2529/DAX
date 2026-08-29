import cv2
import numpy as np
import logging
from insightface.app import FaceAnalysis
from config.settings import settings

logger = logging.getLogger("FaceEngine")

class FaceEngine:
    def __init__(self):
        providers = ['CUDAExecutionProvider'] if not settings.FORCE_CPU else ['CPUExecutionProvider']
        
        try:
            logger.info(f"Loading InsightFace model ({settings.DETECTION_MODEL}) from local models dir...")
            self.app = FaceAnalysis(
                name=settings.DETECTION_MODEL,
                root=settings.BASE_DIR,  # Uses d:/DAX/models
                providers=providers
            )
            ctx_id = 0 if not settings.FORCE_CPU else -1
            self.app.prepare(ctx_id=ctx_id, det_size=(640, 640))
            logger.info("FaceEngine loaded successfully.")
        except Exception as e:
            logger.error(f"Failed to load FaceEngine: {e}")
            self.app = None

    def process_frame(self, frame: np.ndarray):
        if self.app is None:
            return []
            
        faces = self.app.get(frame)
        valid_faces = [f for f in faces if f.det_score >= settings.FACE_SCORE_THRESHOLD]
        return valid_faces

    @staticmethod
    def preprocess_image(img: np.ndarray, apply_clahe=True, gamma=1.0) -> np.ndarray:
        processed = img.copy()
        if gamma != 1.0:
            invGamma = 1.0 / gamma
            table = np.array([((i / 255.0) ** invGamma) * 255 for i in np.arange(0, 256)]).astype("uint8")
            processed = cv2.LUT(processed, table)
        if apply_clahe:
            lab = cv2.cvtColor(processed, cv2.COLOR_BGR2LAB)
            l, a, b = cv2.split(lab)
            clahe = cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))
            cl = clahe.apply(l)
            limg = cv2.merge((cl, a, b))
            processed = cv2.cvtColor(limg, cv2.COLOR_LAB2BGR)
        return processed

face_engine = FaceEngine()
