# app/core/config.py

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # These are set by docker-compose environment: section
    # Defaults work for local dev without Docker
    influx_url:    str = "http://localhost:8086"
    influx_token:  str = "my-token"
    influx_org:    str = "my-org"
    influx_bucket: str = "my-bucket"

    class Config:
        # Also reads from a .env file if present (local dev)
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()