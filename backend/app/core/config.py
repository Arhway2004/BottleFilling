from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    influx_url:    str = "http://localhost:8086"
    influx_token:  str = "my-token"
    influx_org:    str = "my-org"
    influx_bucket: str = "my-bucket"

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()