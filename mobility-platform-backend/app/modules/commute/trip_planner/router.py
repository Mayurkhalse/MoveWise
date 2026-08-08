from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.commute.trip_planner.schemas import CreateTripRequest, TripResponse
from app.modules.commute.trip_planner.service import create_trip_service, get_trips_service, get_trip_by_id
from typing import List

router = APIRouter(prefix="/commute/trips", tags=["Commute - Trip Planner"])

@router.post("", response_model=TripResponse)
async def create_trip(req: CreateTripRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    return await create_trip_service(db, current_user["id"], req)

@router.get("", response_model=List[TripResponse])
async def list_trips(current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_trips_service(db, current_user["id"])

@router.get("/{trip_id}", response_model=TripResponse)
async def get_trip(trip_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    trip = await get_trip_by_id(db, trip_id, current_user["id"])
    if not trip:
        raise HTTPException(status_code=404, detail="Trip plan not found")
    return trip
