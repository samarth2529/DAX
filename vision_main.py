import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config.settings import settings
from database.db_manager import init_db
from backend.api_routes import router
from utils.model_downloader import download_and_extract_model

app = FastAPI(title=settings.PROJECT_NAME)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    print(f"Initializing {settings.PROJECT_NAME}...")
    download_and_extract_model()
    init_db()
    print("Database and Models initialized.")

app.include_router(router, prefix="/api/v1")

if __name__ == "__main__":
    # Ensure this runs on a port different from DAX main to avoid conflicts
    uvicorn.run("vision_main:app", host="127.0.0.1", port=8001, reload=True)
