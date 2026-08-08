from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.freight.matching.service import get_load_matches_service

router = APIRouter(prefix="/freight/matches", tags=["Freight - Matching"])

@router.get("/load/{load_id}")
async def get_matches_for_load(load_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_load_matches_service(db, load_id)
