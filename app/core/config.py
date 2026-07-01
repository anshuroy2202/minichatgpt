"""
Application Configuration Module
"""
import os
from typing import Optional
from dotenv import load_dotenv

load_dotenv()


class Settings:
    """Application Settings"""
    
    # Core
    APP_NAME: str = "MiniGPT AI"
    APP_VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    DEBUG: bool = os.getenv("DEBUG", "False").lower() == "true"
    
    # Server
    HOST: str = os.getenv("HOST", "0.0.0.0")
    PORT: int = int(os.getenv("PORT", "8000"))
    
    # CORS
    ALLOWED_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:8000",
        "http://127.0.0.1:8000",
        "http://127.0.0.1:3000",
    ]
    
    # File Upload
    MAX_FILE_SIZE: int = 100 * 1024 * 1024  # 100MB
    ALLOWED_EXTENSIONS: set = {
        "png", "jpg", "jpeg", "webp",
        "pdf", "docx", "txt",
        "mp3", "wav", "m4a"
    }
    
    # Paths
    UPLOAD_DIR: str = os.path.join(os.path.dirname(__file__), "../../uploads")
    GENERATED_DIR: str = os.path.join(os.path.dirname(__file__), "../../generated")
    LOGS_DIR: str = os.path.join(os.path.dirname(__file__), "../../logs")
    
    # AI Models
    MODEL_SOURCE: str = os.getenv("MODEL_SOURCE", "huggingface")  # huggingface, openai, local
    OPENAI_API_KEY: Optional[str] = os.getenv("OPENAI_API_KEY")
    GEMINI_API_KEY: Optional[str] = os.getenv("GEMINI_API_KEY")
    
    # Streaming
    STREAMING_ENABLED: bool = os.getenv("STREAMING_ENABLED", "True").lower() == "true"
    
    # Temperature settings
    DEFAULT_TEMPERATURE: float = 0.7
    DEFAULT_TOP_P: float = 0.9
    DEFAULT_TOP_K: int = 50
    DEFAULT_MAX_TOKENS: int = 2048
    
    class Config:
        env_file = ".env"


settings = Settings()
