from sqlalchemy import Column, String, Float, Integer, DateTime, Boolean, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from datetime import datetime, timezone
import uuid
from config.settings import settings

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, index=True)
    registration_date = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    recognition_count = Column(Integer, default=0)
    last_seen = Column(DateTime, default=lambda: datetime.now(timezone.utc))

class RecognitionLog(Base):
    __tablename__ = "recognition_logs"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    user_id = Column(String, nullable=True) 
    confidence = Column(Float, nullable=True)
    status = Column(String)

class EmbeddingMetadata(Base):
    __tablename__ = "embeddings_meta"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    faiss_id = Column(Integer, unique=True, index=True)
    user_id = Column(String, index=True)

engine = create_engine(f"sqlite:///{settings.DATABASE_PATH}", connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
