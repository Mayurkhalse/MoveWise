from bson import ObjectId
from datetime import datetime, timezone
from fastapi import HTTPException
from app.core.security import get_password_hash, verify_password, create_access_token
from app.core.exceptions import UserAlreadyExistsException, EntityNotFoundException
from app.core.otp import verify_otp as core_verify_otp

async def register_user(db, req):
    existing = await db.users.find_one({"phone_number": req.phone_number})
    if existing:
        raise UserAlreadyExistsException()

    user_data = {
        "phone_number": req.phone_number,
        "full_name": req.full_name,
        "password_hash": get_password_hash(req.password) if req.password else None,
        "role": req.role.value,
        "verification_status": "unverified",
        "home_location": req.home_location.dict() if req.home_location else None,
        "work_location": req.work_location.dict() if req.work_location else None,
        "trusted_contacts": [],
        "created_at": datetime.now(timezone.utc),
        "updated_at": datetime.now(timezone.utc),
    }

    res = await db.users.insert_one(user_data)
    user_id = res.inserted_id

    # Initialize wallet
    wallet_data = {
        "user_id": user_id,
        "balance": 1000.0,
        "mode": "simulated",
        "currency": "INR",
        "updated_at": datetime.now(timezone.utc)
    }
    wallet_res = await db.wallets.insert_one(wallet_data)
    await db.users.update_one({"_id": user_id}, {"$set": {"wallet_id": wallet_res.inserted_id}})

    user = await db.users.find_one({"_id": user_id})
    return format_user(user)

async def verify_otp_service(db, req):
    if not core_verify_otp(req.phone_number, req.otp):
        raise HTTPException(status_code=400, detail="Invalid OTP code")
    
    user = await db.users.find_one({"phone_number": req.phone_number})
    if not user:
        # Register new passenger
        user_data = {
            "phone_number": req.phone_number,
            "full_name": f"User {req.phone_number[-4:]}",
            "password_hash": None,
            "role": "passenger",
            "verification_status": "phone_verified",
            "trusted_contacts": [],
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        }
        res = await db.users.insert_one(user_data)
        user_id = res.inserted_id

        wallet_data = {
            "user_id": user_id,
            "balance": 1000.0,
            "mode": "simulated",
            "currency": "INR",
            "updated_at": datetime.now(timezone.utc)
        }
        wallet_res = await db.wallets.insert_one(wallet_data)
        await db.users.update_one({"_id": user_id}, {"$set": {"wallet_id": wallet_res.inserted_id}})
        user = await db.users.find_one({"_id": user_id})
    else:
        if user["verification_status"] == "unverified":
            await db.users.update_one({"_id": user["_id"]}, {"$set": {"verification_status": "phone_verified"}})
            user["verification_status"] = "phone_verified"

    return format_user(user)

async def login_user(db, req):
    user = await db.users.find_one({"phone_number": req.phone_number})
    if not user:
        raise EntityNotFoundException("User not found")
    
    if user.get("password_hash") and req.password:
        if not verify_password(req.password, user["password_hash"]):
            raise HTTPException(status_code=400, detail="Incorrect password")
    elif not user.get("password_hash") and not req.password:
        raise HTTPException(status_code=400, detail="Password required for this account")
    
    return format_user(user)

async def upload_verification_doc(db, user_id: str, req):
    doc_data = {
        "user_id": ObjectId(user_id),
        "document_type": req.document_type,
        "document_number_masked": req.document_number[:2] + "*" * (len(req.document_number) - 4) + req.document_number[-2:] if len(req.document_number) > 4 else "***",
        "file_url": req.file_url,
        "status": "approved",
        "reviewed_by": None,
        "created_at": datetime.now(timezone.utc)
    }
    res = await db.verification_documents.insert_one(doc_data)
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"verification_status": "id_verified", "id_document_ref": res.inserted_id}}
    )
    return str(res.inserted_id)

def format_user(user):
    user["id"] = str(user["_id"])
    del user["_id"]
    if "password_hash" in user:
        del user["password_hash"]
    if "wallet_id" in user:
        user["wallet_id"] = str(user["wallet_id"])
    return user
