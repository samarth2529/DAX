import sqlite3
import json
import os
from typing import List, Dict

DB_PATH = os.path.join(os.path.dirname(__file__), "dax_memory.db")

def init_db():
    """Initializes the local SQLite database for privacy-first memory."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Table for conversational history
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS chat_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            role TEXT,
            content TEXT
        )
    """)
    
    # Table for keys and settings
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT
        )
    """)
    
    conn.commit()
    conn.close()

def save_message(role: str, content: str):
    """Saves a message to the local chat history."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("INSERT INTO chat_history (role, content) VALUES (?, ?)", (role, content))
    conn.commit()
    conn.close()

def get_history(limit: int = 20) -> List[Dict]:
    """Retrieves the recent chat history."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT role, content FROM chat_history ORDER BY id DESC LIMIT ?", (limit,))
    rows = cursor.fetchall()
    conn.close()
    
    # Reverse to get chronological order
    history = [{"role": row[0], "parts": [row[1]]} for row in reversed(rows)]
    return history

def save_setting(key: str, value: str):
    """Saves a setting/API key locally."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", (key, value))
    conn.commit()
    conn.close()

def get_setting(key: str) -> str:
    """Retrieves a setting/API key."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("SELECT value FROM settings WHERE key=?", (key,))
    row = cursor.fetchone()
    conn.close()
    return row[0] if row else None

# Initialize on import
init_db()
