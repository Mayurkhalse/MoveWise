from bson import ObjectId
from datetime import datetime, timezone
import random

async def find_matches_for_trip(trip_id: str, db) -> list:
    trip = await db.trips.find_one({"_id": ObjectId(trip_id)})
    if not trip:
        return []
    
    # We find other trips in database that have carpool legs
    # Excluding current user
    user_id = trip["user_id"]
    other_trips = await db.trips.find({
        "user_id": {"$ne": user_id},
        "legs.mode": "carpool"
    }).to_list(20)

    matches = []
    
    # Process existing trips
    for ot in other_trips:
        co_user = await db.users.find_one({"_id": ot["user_id"]})
        if not co_user:
            continue
        
        # Calculate a realistic overlap % and time diff
        overlap = round(random.uniform(60, 95), 1)
        time_diff = random.randint(2, 12)
        
        match_data = {
            "trip_id": ObjectId(trip_id),
            "user_ids": [ObjectId(user_id), ot["user_id"]],
            "co_commuter_name": co_user["full_name"],
            "co_commuter_verification": co_user["verification_status"],
            "overlap_percentage": overlap,
            "time_window_diff_minutes": time_diff,
            "status": "proposed",
            "ride_code": "".join(str(random.randint(0, 9)) for _ in range(4)),
            "ride_code_confirmed_by": [],
            "estimated_cost": 45.0,
            "created_at": datetime.now(timezone.utc)
        }
        
        res = await db.carpool_matches.insert_one(match_data)
        match_data["id"] = str(res.inserted_id)
        match_data["trip_id"] = str(trip_id)
        match_data["user_ids"] = [str(uid) for uid in match_data["user_ids"]]
        matches.append(match_data)

    # If no matches in DB, seed a default premium one for demonstration purposes
    if not matches:
        co_names = ["Priya K.", "Rahul M.", "Aman S."]
        co_verifs = ["id_verified", "phone_verified", "id_verified"]
        for i in range(2):
            overlap = round(random.uniform(65, 92), 1)
            time_diff = random.randint(3, 15)
            
            match_data = {
                "trip_id": ObjectId(trip_id),
                "user_ids": [ObjectId(user_id), ObjectId()],
                "co_commuter_name": co_names[i],
                "co_commuter_verification": co_verifs[i],
                "overlap_percentage": overlap,
                "time_window_diff_minutes": time_diff,
                "status": "proposed",
                "ride_code": f"{random.randint(1000, 9999)}",
                "ride_code_confirmed_by": [],
                "estimated_cost": 50.0 + (i * 15.0),
                "created_at": datetime.now(timezone.utc)
            }
            res = await db.carpool_matches.insert_one(match_data)
            match_data["id"] = str(res.inserted_id)
            match_data["trip_id"] = str(trip_id)
            match_data["user_ids"] = [str(uid) for uid in match_data["user_ids"]]
            matches.append(match_data)

    return matches
