import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "DAX Vision Core"
    
    BASE_DIR: str = "d:/DAX"
    MODELS_DIR: str = os.path.join(BASE_DIR, "models")
    DATABASE_PATH: str = os.path.join(BASE_DIR, "database", "dax_vision.db")
    FAISS_INDEX_PATH: str = os.path.join(BASE_DIR, "database", "faiss_index.bin")
    
    DETECTION_MODEL: str = "buffalo_l"
    FACE_SCORE_THRESHOLD: float = 0.6
    EMBEDDING_DIM: int = 512
    
    CONFIDENCE_RECOGNIZED: float = 0.65
    CONFIDENCE_LIKELY: float = 0.55
    
    FORCE_CPU: bool = False
    
settings = Settings()
