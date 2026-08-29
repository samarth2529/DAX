from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, WebSocket, WebSocketDisconnect, Form
from sqlalchemy.orm import Session
from typing import List
import cv2
import numpy as np
import base64
import json
import random
import time

from database.db_manager import get_db, User, RecognitionLog, EmbeddingMetadata
from database.vector_store import vector_store
from backend.engine import face_engine
from backend.pipeline import pipeline

router = APIRouter()

@router.post("/register")
async def register_user(
    name: str = Form(...),
    files: List[UploadFile] = File(...),
    db: Session = Depends(get_db)
):
    if len(files) < 5:
        raise HTTPException(status_code=400, detail="Minimum 5 images required.")
        
    user = User(name=name)
    db.add(user)
    db.commit()
    db.refresh(user)
    
    valid = 0
    for file in files:
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        if img is None: continue
            
        faces = face_engine.process_frame(img)
        if len(faces) == 1:
            face = faces[0]
            faiss_id = random.randint(1, 2**60)
            vector_store.add_embedding(face.embedding, faiss_id, user.id)
            db.add(EmbeddingMetadata(faiss_id=faiss_id, user_id=user.id))
            valid += 1
            
    if valid == 0:
        db.delete(user)
        db.commit()
        raise HTTPException(status_code=400, detail="No valid faces found.")
        
    db.commit()
    return {"message": f"Successfully enrolled {name} with {valid} embeddings."}

@router.websocket("/ws/recognize")
async def websocket_recognize(websocket: WebSocket, db: Session = Depends(get_db)):
    await websocket.accept()
    last_log_time = {}
    
    try:
        while True:
            data = await websocket.receive_text()
            msg = json.loads(data)
            
            if msg.get("type") == "FRAME":
                img_data = base64.b64decode(msg["image"].split(',')[1])
                nparr = np.frombuffer(img_data, np.uint8)
                frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
                
                results = pipeline.process_frame(frame)
                
                current_time = time.time()
                for res in results:
                    if res["user_id"]:
                        user = db.query(User).filter(User.id == res["user_id"]).first()
                        res["name"] = user.name if user else "Unknown"
                        
                        if res["status"] == "Recognized" and (current_time - last_log_time.get(res["user_id"], 0) > 10):
                            log = RecognitionLog(user_id=res["user_id"], confidence=res["confidence"], status=res["status"])
                            db.add(log)
                            user.recognition_count += 1
                            user.last_seen = log.timestamp
                            db.commit()
                            last_log_time[res["user_id"]] = current_time
                    else:
                        res["name"] = res["status"]
                        
                await websocket.send_json({"type": "RESULTS", "data": results})
    except WebSocketDisconnect:
        pass
