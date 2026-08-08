from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.commute.carpool_matching.service import get_matches, accept_match_service, confirm_match_ride_code, get_match_status
from app.modules.commute.carpool_matching.schemas import CarpoolMatchResponse
from typing import List

router = APIRouter(prefix="/commute/matches", tags=["Commute - Carpool Matching"])

@router.get("/propose/{trip_id}", response_model=List[CarpoolMatchResponse])
async def propose_matches(trip_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_matches(db, trip_id)

@router.post("/{match_id}/accept", response_model=CarpoolMatchResponse)
async def accept_match(match_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    match = await accept_match_service(db, match_id)
    if not match:
        raise HTTPException(status_code=404, detail="Match proposal not found")
    return match

@router.post("/{match_id}/confirm-ride-code", response_model=CarpoolMatchResponse)
async def confirm_ride_code(match_id: str, ride_code: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    match, err = await confirm_match_ride_code(db, current_user["id"], match_id, ride_code)
    if err:
        raise HTTPException(status_code=400, detail=err)
    return match

@router.get("/{match_id}", response_model=CarpoolMatchResponse)
async def get_match(match_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    match = await get_match_status(db, match_id)
    if not match:
        raise HTTPException(status_code=404, detail="Match not found")
    return match
