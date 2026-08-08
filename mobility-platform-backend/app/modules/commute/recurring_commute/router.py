from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.dependencies import get_current_user, get_db
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter(prefix="/commute/recurring", tags=["Commute - Recurring Setup"])

class RecurringCommuteRequest(BaseModel):
    days_of_week: List[int]
    origin: dict
    destination: dict
    preferred_time_window: dict

@router.post("")
async def create_recurring(req: RecurringCommuteRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    data = {
        "user_id": ObjectId(current_user["id"]),
        "days_of_week": req.days_of_week,
        "origin": req.origin,
        "destination": req.destination,
        "preferred_time_window": req.preferred_time_window,
        "active": True
    }
    res = await db.recurring_commutes.insert_one(data)
    return {"message": "Recurring commute set up successfully", "id": str(res.inserted_id)}

@router.get("")
async def list_recurring(current_user=Depends(get_current_user), db=Depends(get_db)):
    items = await db.recurring_commutes.find({"user_id": ObjectId(current_user["id"])}).to_list(100)
    for i in items:
        i["id"] = str(i["_id"])
        i["user_id"] = str(i["user_id"])
        del i["_id"]
    return items

@router.delete("/{item_id}")
async def delete_recurring(item_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    await db.recurring_commutes.delete_one({"_id": ObjectId(item_id), "user_id": ObjectId(current_user["id"])})
    return {"message": "Recurring profile deleted"}
