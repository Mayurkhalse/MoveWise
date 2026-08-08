from fastapi import Header, Depends
from bson import ObjectId
from app.db.mongo_client import MongoClientManager
from app.core.security import decode_access_token
from app.core.exceptions import CredentialsException

async def get_db():
    db = MongoClientManager.get_db()
    return db

async def get_current_user(authorization: str = Header(None), db=Depends(get_db)):
    if not authorization or not authorization.startswith("Bearer "):
        raise CredentialsException()
    token = authorization.split(" ")[1]
    payload = decode_access_token(token)
    if not payload or "sub" not in payload:
        raise CredentialsException()
    user_id = payload["sub"]
    try:
        user_oid = ObjectId(user_id)
    except Exception:
        raise CredentialsException()
    user = await db.users.find_one({"_id": user_oid})
    if not user:
        raise CredentialsException()
    # Convert _id to string for convenience
    user["id"] = str(user["_id"])
    return user
