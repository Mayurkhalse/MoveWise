from bson import ObjectId
from datetime import datetime, timezone

async def create_load_service(db, user_id: str, req):
    load_data = {
        "shipper_id": ObjectId(user_id),
        "origin": req.origin.dict(),
        "destination": req.destination.dict(),
        "cargo_type": req.cargo_type,
        "weight_kg": req.weight_kg,
        "volume_m3": req.volume_m3,
        "pickup_window": req.pickup_window,
        "status": "open",
        "created_at": datetime.now(timezone.utc)
    }
    
    res = await db.freight_loads.insert_one(load_data)
    return str(res.inserted_id)

async def get_shipper_loads(db, user_id: str):
    loads = await db.freight_loads.find({"shipper_id": ObjectId(user_id)}).to_list(100)
    for l in loads:
        l["id"] = str(l["_id"])
        l["shipper_id"] = str(l["shipper_id"])
        del l["_id"]
    return loads
