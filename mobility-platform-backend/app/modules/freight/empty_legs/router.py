from fastapi import APIRouter, Depends
from app.dependencies import get_db
from app.modules.freight.empty_legs.schemas import EmptyLegRequest
from app.modules.freight.empty_legs.service import post_empty_leg_service, get_empty_legs_list

router = APIRouter(prefix="/freight/empty-legs", tags=["Freight - Empty Legs"])

@router.post("")
async def create_empty_leg(req: EmptyLegRequest, db=Depends(get_db)):
    leg_id = await post_empty_leg_service(db, req)
    return {"message": "Empty leg posted successfully", "id": leg_id}

@router.get("")
async def list_empty_legs(db=Depends(get_db)):
    return await get_empty_legs_list(db)
