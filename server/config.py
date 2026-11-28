import os
from dotenv import load_dotenv
from datetime import timedelta

load_dotenv()

def _require(name):
    value = os.getenv(name)
    if not value: raise RuntimeError(f"Missing required environment variable: {name}")
    return value

def _get_db_url():
    _db_url = _require("DATABASE_URL")
    if _db_url.startswith("postgresql://"):
        _db_url = _db_url.replace("postgres://", "postgresql://", 1)
    return _db_url


class Config:

    SECRET_KEY = _require("SECRET_KEY")
    JWT_SECRET_KEY = _require("JWT_SECRET_KEY")
    JWT_EXPIRES_HOURS = timedelta(hours = int(os.environ.get("JWT_EXPIRES_HOURS", "8")))

    SQLALCHEMY_DATABASE_URI = _get_db_url()
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    CORS_ORIGINS = [
        o.strip()
        for o in os.environ.get(
            "CORS_ORIGINS", (
                "http://localhost:5173,"
                "http://127.0.0.1:5173,"
            ),).split(",")
        if o.strip()
    ]