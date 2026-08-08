from bson import ObjectId
from datetime import datetime, timezone

async def confirm_freight_match_service(db, user_id: str, match_id: str, price: float):
    match = await db.freight_matches.find_one({"_id": ObjectId(match_id)})
    if not match:
        return None

    await db.freight_matches.update_one({"_id": ObjectId(match_id)}, {"$set": {"status": "confirmed"}})

    booking_data = {
        "match_id": ObjectId(match_id),
        "agreed_price": price,
        "status": "confirmed",
        "pickup_confirmed_at": None,
        "delivery_confirmed_at": None,
        "created_at": datetime.now(timezone.utc)
    }
    res = await db.freight_bookings.insert_one(booking_data)
    
    await db.freight_loads.update_one({"_id": match["load_id"]}, {"$set": {"status": "matched"}})
    await db.empty_legs.update_one({"_id": match["empty_leg_id"]}, {"$set": {"status": "matched"}})

    trip_log = {
        "trip_reference_id": res.inserted_id,
        "trip_type": "freight",
        "participant_ids": [ObjectId(user_id)],
        "route_summary": {
            "price": price
        },
        "started_at": datetime.now(timezone.utc),
        "ended_at": None,
        "duration_minutes": 0
    }
    await db.trip_logs.insert_one(trip_log)
    return str(res.inserted_id)

async def get_freight_bookings_list(db):
    bookings = await db.freight_bookings.find().to_list(100)
    for b in bookings:
        b["id"] = str(b["_id"])
        b["match_id"] = str(b["match_id"])
        del b["_id"]
    return bookings
