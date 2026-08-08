from bson import ObjectId

async def register_owner_service(db, user_id: str, company_name: str, gst_number: str):
    owner = await db.fleet_owners.find_one({"user_id": ObjectId(user_id)})
    if owner:
        return str(owner["_id"]), True

    fleet_data = {
        "user_id": ObjectId(user_id),
        "company_name": company_name,
        "gst_number": gst_number,
        "verification_status": "verified"
    }
    res = await db.fleet_owners.insert_one(fleet_data)
    await db.users.update_one({"_id": ObjectId(user_id)}, {"$set": {"role": "fleet_owner"}})
    return str(res.inserted_id), False

async def add_truck_service(db, user_id: str, req):
    owner = await db.fleet_owners.find_one({"user_id": ObjectId(user_id)})
    if not owner:
        return None

    truck_data = {
        "owner_id": owner["_id"],
        "vehicle_number": req.vehicle_number,
        "vehicle_type": req.vehicle_type,
        "capacity_kg": req.capacity_kg,
        "capacity_volume_m3": req.capacity_volume_m3,
        "status": "active"
    }
    res = await db.trucks.insert_one(truck_data)
    return str(res.inserted_id)

async def get_fleet_trucks(db, user_id: str):
    owner = await db.fleet_owners.find_one({"user_id": ObjectId(user_id)})
    if not owner:
        return []
    trucks = await db.trucks.find({"owner_id": owner["_id"]}).to_list(100)
    for t in trucks:
        t["id"] = str(t["_id"])
        t["owner_id"] = str(t["owner_id"])
        del t["_id"]
    return trucks
