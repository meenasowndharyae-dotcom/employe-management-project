import os
import psycopg
from dotenv import load_dotenv
from pathlib import Path

load_dotenv(Path(__file__).with_name(".env"))

DATABASE_URL = os.getenv("DATABASE_URL")
print("Database URL Loaded:",bool(DATABASE_URL))

def get_connection():
    return psycopg.connect(DATABASE_URL)