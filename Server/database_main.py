import sqlite3
import os

DB_PATH = os.getenv("DATABASE_PATH","llm_lab.db")

def get_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn