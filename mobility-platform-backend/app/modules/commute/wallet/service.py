from bson import ObjectId
from datetime import datetime, timezone

async def get_wallet_balance(db, user_id: str):
    wallet = await db.wallets.find_one({"user_id": ObjectId(user_id)})
    if not wallet:
        return {"balance": 0.0, "currency": "INR"}
    return {"balance": float(wallet["balance"]), "currency": wallet.get("currency", "INR")}

async def topup_wallet_service(db, user_id: str, amount: float):
    wallet = await db.wallets.find_one({"user_id": ObjectId(user_id)})
    if not wallet:
        return None
    
    new_balance = float(wallet["balance"]) + amount
    await db.wallets.update_one(
        {"_id": wallet["_id"]},
        {"$set": {"balance": new_balance, "updated_at": datetime.now(timezone.utc)}}
    )
    
    txn_data = {
        "wallet_id": wallet["_id"],
        "type": "credit",
        "amount": amount,
        "reference_type": "topup",
        "reference_id": None,
        "gateway_txn_id": "simulated_txn_" + str(int(datetime.now(timezone.utc).timestamp())),
        "status": "success",
        "created_at": datetime.now(timezone.utc)
    }
    await db.wallet_transactions.insert_one(txn_data)
    return new_balance

async def get_wallet_txns(db, user_id: str):
    wallet = await db.wallets.find_one({"user_id": ObjectId(user_id)})
    if not wallet:
        return []
    txns = await db.wallet_transactions.find({"wallet_id": wallet["_id"]}).sort("created_at", -1).to_list(50)
    for t in txns:
        t["id"] = str(t["_id"])
        t["wallet_id"] = str(t["wallet_id"])
        if t.get("reference_id"):
            t["reference_id"] = str(t["reference_id"])
        del t["_id"]
    return txns
