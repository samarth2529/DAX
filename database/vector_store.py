import faiss
import numpy as np
import os
import pickle
import logging
from config.settings import settings

logger = logging.getLogger("VectorStore")

class VectorStore:
    def __init__(self):
        self.dimension = settings.EMBEDDING_DIM
        self.index_path = settings.FAISS_INDEX_PATH
        self.map_path = self.index_path + ".map"
        self._load_or_create()
        
    def _load_or_create(self):
        if os.path.exists(self.index_path) and os.path.exists(self.map_path):
            try:
                self.index = faiss.read_index(self.index_path)
                with open(self.map_path, 'rb') as f:
                    self.id_to_user = pickle.load(f)
                logger.info(f"Loaded Faiss index.")
            except Exception as e:
                logger.error(f"Error loading Faiss index: {e}. Recreating.")
                self._create_new()
        else:
            self._create_new()
            
    def _create_new(self):
        base_index = faiss.IndexFlatIP(self.dimension) 
        self.index = faiss.IndexIDMap(base_index)
        self.id_to_user = {}

    def add_embedding(self, embedding: np.ndarray, faiss_id: int, user_id: str):
        if embedding.ndim == 1:
            embedding = np.expand_dims(embedding, axis=0)
        embedding = embedding.astype(np.float32)
        faiss.normalize_L2(embedding)
        ids = np.array([faiss_id], dtype=np.int64)
        self.index.add_with_ids(embedding, ids)
        self.id_to_user[faiss_id] = user_id
        self.save()
        
    def search(self, embedding: np.ndarray, k=1):
        if self.index.ntotal == 0:
            return []
        if embedding.ndim == 1:
            embedding = np.expand_dims(embedding, axis=0)
        embedding = embedding.astype(np.float32)
        faiss.normalize_L2(embedding)
        distances, indices = self.index.search(embedding, k)
        
        results = []
        for i, idx in enumerate(indices[0]):
            if idx != -1:
                user_id = self.id_to_user.get(idx)
                confidence = float(distances[0][i])
                results.append({"user_id": user_id, "confidence": confidence, "faiss_id": int(idx)})
        return results

    def save(self):
        faiss.write_index(self.index, self.index_path)
        with open(self.map_path, 'wb') as f:
            pickle.dump(self.id_to_user, f)
            
vector_store = VectorStore()
