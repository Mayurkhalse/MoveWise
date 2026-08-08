import asyncio
import logging
from pymongo import IndexModel, ASCENDING, GEOSPHERE
from app.db.mongo_client import MongoClientManager

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def create_indexes():
    db = MongoClientManager.get_db()
    
    # 1. Users Indexes
    try:
        await db.users.create_index([("phone_number", ASCENDING)], unique=True)
        await db.users.create_index([("home_location", GEOSPHERE)])
        await db.users.create_index([("work_location", GEOSPHERE)])
        logger.info("Successfully created indexes for users collection.")
    except Exception as e:
        logger.error(f"Error creating users indexes: {e}")

    # 2. Verification documents indexes
    try:
        await db.verification_documents.create_index([("user_id", ASCENDING)])
        logger.info("Successfully created indexes for verification_documents.")
    except Exception as e:
        logger.error(f"Error creating verification_documents indexes: {e}")

    # 3. Trucks Indexes
    try:
        await db.trucks.create_index([("vehicle_number", ASCENDING)], unique=True)
        await db.trucks.create_index([("owner_id", ASCENDING)])
        logger.info("Successfully created indexes for trucks collection.")
    except Exception as e:
        logger.error(f"Error creating trucks indexes: {e}")

    # 4. Freight Loads Indexes
    try:
        await db.freight_loads.create_index([("shipper_id", ASCENDING)])
        await db.freight_loads.create_index([("origin", GEOSPHERE)])
        await db.freight_loads.create_index([("destination", GEOSPHERE)])
        logger.info("Successfully created indexes for freight_loads.")
    except Exception as e:
        logger.error(f"Error creating freight_loads indexes: {e}")

    # 5. Empty Legs Indexes
    try:
        await db.empty_legs.create_index([("truck_id", ASCENDING)])
        await db.empty_legs.create_index([("origin", GEOSPHERE)])
        await db.empty_legs.create_index([("destination", GEOSPHERE)])
        logger.info("Successfully created indexes for empty_legs.")
    except Exception as e:
        logger.error(f"Error creating empty_legs indexes: {e}")

    # 6. Trips Indexes
    try:
        await db.trips.create_index([("user_id", ASCENDING)])
        await db.trips.create_index([("origin", GEOSPHERE)])
        await db.trips.create_index([("destination", GEOSPHERE)])
        logger.info("Successfully created indexes for trips.")
    except Exception as e:
        logger.error(f"Error creating trips indexes: {e}")

    # 7. Carpool Matches
    try:
        await db.carpool_matches.create_index([("status", ASCENDING), ("time_window_diff_minutes", ASCENDING)])
        logger.info("Successfully created indexes for carpool_matches.")
    except Exception as e:
        logger.error(f"Error creating carpool_matches indexes: {e}")

    # 8. Freight Matches
    try:
        await db.freight_matches.create_index([("status", ASCENDING), ("date_window_fit", ASCENDING), ("capacity_fit", ASCENDING)])
        logger.info("Successfully created indexes for freight_matches.")
    except Exception as e:
        logger.error(f"Error creating freight_matches indexes: {e}")

    # 9. SOS Alerts Indexes
    try:
        await db.sos_alerts.create_index([("location_at_trigger", GEOSPHERE)])
        logger.info("Successfully created indexes for sos_alerts.")
    except Exception as e:
        logger.error(f"Error creating sos_alerts indexes: {e}")

if __name__ == "__main__":
    asyncio.run(create_indexes())
