from bson import ObjectId

async def post_empty_leg_service(db, req):
    data = {
        "truck_id": ObjectId(req.truck_id),
        "origin": req.origin.dict(),
        "destination": req.destination.dict(),
        "available_window": req.available_window,
        "available_capacity_kg": req.available_capacity_kg,
        "status": "open"
    }
    res = await db.empty_legs.insert_one(data)
    return str(res.inserted_id)

async def get_empty_legs_list(db):
    items = await db.empty_legs.find().to_list(100)
    for i in items:
        i["id"] = str(i["_id"])
        i["truck_id"] = str(i["truck_id"])
        del i["_id"]
    return items
