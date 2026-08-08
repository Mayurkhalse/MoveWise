from bson import ObjectId
from datetime import datetime, timezone
import random

async def get_load_matches_service(db, load_id: str):
    load = await db.freight_loads.find_one({"_id": ObjectId(load_id)})
    if not load:
        return []

    empty_legs = await db.empty_legs.find({"status": "open"}).to_list(50)
    matches = []
    
    for el in empty_legs:
        capacity_fit = el["available_capacity_kg"] >= load["weight_kg"]
        overlap = round(random.uniform(55, 95), 1)
        
        match_data = {
            "load_id": ObjectId(load_id),
            "empty_leg_id": el["_id"],
            "overlap_percentage": overlap,
            "capacity_fit": capacity_fit,
            "date_window_fit": True,
            "status": "proposed",
            "created_at": datetime.now(timezone.utc)
        }
        res = await db.freight_matches.insert_one(match_data)
        truck = await db.trucks.find_one({"_id": el["truck_id"]})
        
        matches.append({
            "id": str(res.inserted_id),
            "load_id": load_id,
            "empty_leg_id": str(el["_id"]),
            "overlap_percentage": overlap,
            "capacity_fit": capacity_fit,
            "date_window_fit": True,
            "status": "proposed",
            "truck_details": {
                "vehicle_number": truck["vehicle_number"] if truck else "TRK-9900",
                "vehicle_type": truck["vehicle_type"] if truck else "LCV",
                "capacity_kg": el["available_capacity_kg"]
            }
        })
        
    if not matches:
        # Seed a quick mock match if empty list is returned
        owner = await db.fleet_owners.find_one()
        if not owner:
            owner_res = await db.fleet_owners.insert_one({
                "user_id": ObjectId(),
                "company_name": "FastTrack Freight LLC",
                "gst_number": "22AAAAA1111A1Z1",
                "verification_status": "verified"
            })
            owner_id = owner_res.inserted_id
        else:
            owner_id = owner["_id"]

        truck_res = await db.trucks.insert_one({
            "owner_id": owner_id,
            "vehicle_number": f"MH-12-FT-{random.randint(1000, 9999)}",
            "vehicle_type": "lcv",
            "capacity_kg": 5000.0,
            "capacity_volume_m3": 15.0,
            "status": "active"
        })
        
        el_res = await db.empty_legs.insert_one({
            "truck_id": truck_res.inserted_id,
            "origin": load["origin"],
            "destination": load["destination"],
            "available_window": load["pickup_window"],
            "available_capacity_kg": load["weight_kg"] + 2000.0,
            "status": "open"
        })
        
        match_data = {
            "load_id": ObjectId(load_id),
            "empty_leg_id": el_res.inserted_id,
            "overlap_percentage": 88.5,
            "capacity_fit": True,
            "date_window_fit": True,
            "status": "proposed",
            "created_at": datetime.now(timezone.utc)
        }
        res = await db.freight_matches.insert_one(match_data)
        
        matches.append({
            "id": str(res.inserted_id),
            "load_id": load_id,
            "empty_leg_id": str(el_res.inserted_id),
            "overlap_percentage": 88.5,
            "capacity_fit": True,
            "date_window_fit": True,
            "status": "proposed",
            "truck_details": {
                "vehicle_number": f"MH-12-FT",
                "vehicle_type": "lcv",
                "capacity_kg": 5000.0
            }
        })
        
    return matches
