from fastapi import APIRouter, Depends, HTTPException
from bson import ObjectId
from app.dependencies import get_current_user, get_db
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter(prefix="/commute/corporate", tags=["Commute - B2B Corporate"])

@router.get("/stats")
async def get_corporate_stats(current_user=Depends(get_current_user), db=Depends(get_db)):
    # Simulating corporate account metrics for user UI
    return {
        "enrolled_employees": 342,
        "carpool_adoption_rate": 62.5,
        "carbon_saved_co2_kg": 4120.0,
        "subsidy_spent_inr": 24800.0,
        "subsidy_config": {
            "type": "percentage",
            "value": 50
        }
    }

@router.get("/employees")
async def list_employees(current_user=Depends(get_current_user), db=Depends(get_db)):
    # Returns simulated active employee carpools for dashboard list
    return [
        {"name": "Amit Sharma", "department": "Engineering", "trips_matched": 18, "savings_inr": 920.0, "status": "active"},
        {"name": "Neha Patel", "department": "Marketing", "trips_matched": 12, "savings_inr": 600.0, "status": "active"},
        {"name": "Sanjay Rao", "department": "HR", "trips_matched": 24, "savings_inr": 1200.0, "status": "active"},
        {"name": "Divya Nair", "department": "Product", "trips_matched": 5, "savings_inr": 250.0, "status": "idle"}
    ]
