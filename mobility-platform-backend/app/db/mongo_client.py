from motor.motor_asyncio import AsyncIOMotorClient
from app.config import settings
import logging

logger = logging.getLogger(__name__)

class MongoClientManager:
    client: AsyncIOMotorClient = None
    db = None

    @classmethod
    def get_client(cls) -> AsyncIOMotorClient:
        if cls.client is None:
            logger.info("Initializing Async MongoDB Client...")
            cls.client = AsyncIOMotorClient(settings.MONGO_URI)
            cls.db = cls.client[settings.MONGO_DB_NAME]
        return cls.client

    @classmethod
    def get_db(cls):
        if cls.db is None:
            cls.get_client()
        return cls.db

    @classmethod
    def close_client(cls):
        if cls.client is not None:
            logger.info("Closing Async MongoDB Client...")
            cls.client.close()
            cls.client = None
            cls.db = None
