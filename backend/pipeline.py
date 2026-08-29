import numpy as np
import logging
from backend.engine import face_engine
from backend.tracker import tracker
from database.vector_store import vector_store
from config.settings import settings

logger = logging.getLogger("VisionPipeline")

class VisionPipeline:
    def process_frame(self, frame: np.ndarray):
        faces = face_engine.process_frame(frame)
        if not faces:
            tracker.update([], [])
            return []
            
        rects = []
        face_data_list = []
        for face in faces:
            rects.append(face.bbox.astype(int))
            face_data_list.append(face)
            
        tracked_objects = tracker.update(rects, face_data_list)
        results = []
        
        for obj_id, obj_info in tracked_objects.items():
            face_data = obj_info["data"]
            box = face_data.bbox.astype(int)
            embedding = face_data.embedding
            
            matches = vector_store.search(embedding, k=1)
            
            status = "Unknown"
            user_id = None
            confidence = 0.0
            
            if matches:
                best_match = matches[0]
                confidence = best_match["confidence"]
                
                if confidence >= settings.CONFIDENCE_RECOGNIZED:
                    status = "Recognized"
                    user_id = best_match["user_id"]
                elif confidence >= settings.CONFIDENCE_LIKELY:
                    status = "Likely"
                    user_id = best_match["user_id"]
                    
            results.append({
                "track_id": obj_id,
                "bbox": box.tolist(),
                "status": status,
                "user_id": user_id,
                "confidence": confidence
            })
            
        return results

pipeline = VisionPipeline()
