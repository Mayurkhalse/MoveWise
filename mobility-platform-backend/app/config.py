import os
from pydantic_settings import BaseSettings
from pydantic import Field

class Settings(BaseSettings):
    MONGO_URI: str = Field(default="mongodb://localhost:27017")
    MONGO_DB_NAME: str = Field(default="movewise")
    JWT_SECRET: str = Field(default="movewise_super_secret_key_1234567890")
    JWT_EXPIRY_MINUTES: int = Field(default=1440)
    SMS_PROVIDER_API_KEY: str = Field(default="mock_sms_key")
    ID_VERIFICATION_API_KEY: str = Field(default="mock_id_key")
    MAPS_API_KEY: str = Field(default="mock_maps_key")
    CORS_ALLOWED_ORIGINS: str = Field(default="*")

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()
