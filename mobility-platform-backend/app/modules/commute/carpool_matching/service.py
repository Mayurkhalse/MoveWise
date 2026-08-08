from bson import ObjectId
from datetime import datetime, timezone
import random
from app.modules.commute.carpool_matching.engine import find_matches_for_trip

async def get_matches(db, trip_id: str):
    return await find_matches_for_trip(trip_id, db)

async def accept_match_service(db, match_id: str):
    match = await db.carpool_matches.find_one({"_id": ObjectId(match_id)})
    if not match:
        return None
    await db.carpool_matches.update_one(
        {"_id": ObjectId(match_id)},
        {"$set": {"status": "accepted"}}
    )
    match["status"] = "accepted"
    return format_match(match)

async def confirm_match_ride_code(db, user_id: str, match_id: str, ride_code: str):
    match = await db.carpool_matches.find_one({"_id": ObjectId(match_id)})
    if not match:
        return None, "Match not found"
    
    if match["ride_code"] != ride_code:
        return None, "Incorrect ride code code"

    # Wallet debit
    user_oid = ObjectId(user_id)
    wallet = await db.wallets.find_one({"user_id": user_oid})
    cost = float(match.get("estimated_cost", 50.0))
    
    if wallet and float(wallet["balance"]) >= cost:
        new_balance = float(wallet["balance"]) - cost
        await db.wallets.update_one({"user_id": user_oid}, {"$set": {"balance": new_balance}})
        
        txn_data = {
            "wallet_id": wallet["_id"],
            "type": "debit",
            "amount": cost,
            "reference_type": "trip",
            "reference_id": match["_id"],
            "gateway_txn_id": None,
            "status": "success",
            "created_at": datetime.now(timezone.utc)
        }
        await db.wallet_transactions.insert_one(txn_data)
    else:
        return None, "Insufficient wallet balance"

    await db.carpool_matches.update_one(
        {"_id": ObjectId(match_id)},
        {"$set": {"status": "confirmed", "confirmed_at": datetime.now(timezone.utc)}}
    )
    
    # Audit log
    trip_log = {
        "trip_reference_id": match["_id"],
        "trip_type": "commute",
        "participant_ids": match["user_ids"],
        "route_summary": {
            "overlap_percentage": match["overlap_percentage"]
        },
        "started_at": datetime.now(timezone.utc),
        "ended_at": datetime.now(timezone.utc),
        "duration_minutes": 25
    }
    await db.trip_logs.insert_one(trip_log)

    match["status"] = "confirmed"
    return format_match(match), None

async def get_match_status(db, match_id: str):
    match = await db.carpool_matches.find_one({"_id": ObjectId(match_id)})
    if not match:
        return None
    return format_match(match)

def format_match(match):
    match["id"] = str(match["_id"])
    match["trip_id"] = str(match["trip_id"])
    match["user_ids"] = [str(uid) for uid in match["user_ids"]]
    del match["_id"]
    return match
