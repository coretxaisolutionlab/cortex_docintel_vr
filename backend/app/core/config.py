from functools import lru_cache
from pathlib import Path
from typing import List

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


BASE_DIR = Path(__file__).resolve().parent.parent.parent
_LOCAL_REPO_DB = (BASE_DIR / ".." / "database" / "docintel.db").resolve()
_DEFAULT_DB_PATH = _LOCAL_REPO_DB if _LOCAL_REPO_DB.parent.exists() else (BASE_DIR / "data" / "docintel.db")


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # App
    app_name: str = "DocIntel AI Backend"
    app_version: str = "2.0.0"
    environment: str = "development"
    debug: bool = False
    api_v1_prefix: str = "/api/v1"

    # Server
    host: str = "0.0.0.0"
    port: int = 8000
    workers: int = 2

    # Security / CORS
    cors_origins: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://*.vercel.app",
    ]
    rate_limit_requests: int = 60
    rate_limit_window_seconds: int = 60

    # Database (SQLite local default, PostgreSQL supported via env)
    database_url: str = f"sqlite:///{_DEFAULT_DB_PATH.as_posix()}"

    # Storage
    upload_dir: Path = BASE_DIR / "uploads"
    max_upload_size_mb: int = 25
    allowed_extensions: List[str] = [".pdf", ".docx", ".txt"]

    # Optional external LLM key (falls back to built-in local NLP engine when unset)
    openai_api_key: str | None = None
    gemini_api_key: str | None = None

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, value):
        if isinstance(value, str):
            return [item.strip() for item in value.split(",") if item.strip()]
        return value

    @property
    def max_upload_size_bytes(self) -> int:
        return self.max_upload_size_mb * 1024 * 1024


@lru_cache
def get_settings() -> Settings:
    settings = Settings()
    settings.upload_dir.mkdir(parents=True, exist_ok=True)
    return settings
