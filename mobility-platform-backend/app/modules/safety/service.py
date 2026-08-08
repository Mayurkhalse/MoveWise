from bson import ObjectId
from datetime import datetime, timezone
import secrets

async def trigger_emergency_sos(db, user_id: str, req):
    sos_data = {
        "user_id": ObjectId(user_id),
        "trip_type": req.trip_type,
        "trip_reference_id": ObjectId(req.trip_reference_id) if req.trip_reference_id else None,
        "location_at_trigger": {
            "type": "Point",
            "coordinates": [req.longitude, req.latitude]
        },
        "status": "triggered",
        "resolved_by": None,
        "created_at": datetime.now(timezone.utc)
    }
    
    res = await db.sos_alerts.insert_one(sos_data)
    
    # Simulate dispatching alerts
    contacts = await db.trusted_contacts.find({"user_id": ObjectId(user_id)}).to_list(20)
    for c in contacts:
        print(f"[SOS SERVICE ALERT DISPATCH] Alert contact: {c['name']} ({c['phone_number']}) at [{req.latitude}, {req.longitude}]!")

    return str(res.inserted_id)

async def resolve_sos_alert(db, sos_id: str, admin_user_id: str):
    await db.sos_alerts.update_one(
        {"_id": ObjectId(sos_id)},
        {"$set": {"status": "resolved", "resolved_by": ObjectId(admin_user_id)}}
    )

async def start_live_share_service(db, user_id: str, req):
    token = secrets.token_urlsafe(16)
    share_data = {
        "user_id": ObjectId(user_id),
        "trusted_contact_id": ObjectId(req.trusted_contact_id),
        "trip_reference_id": ObjectId(req.trip_reference_id),
        "share_token": token,
        "active": True,
        "started_at": datetime.now(timezone.utc),
        "ended_at": None
    }
    res = await db.live_shares.insert_one(share_data)
    return token, str(res.inserted_id)

async def stop_live_share_service(db, share_id: str):
    await db.live_shares.update_one(
        {"_id": ObjectId(share_id)},
        {"$set": {"active": False, "ended_at": datetime.now(timezone.utc)}}
    )
