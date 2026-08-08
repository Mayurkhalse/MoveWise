from fastapi import APIRouter, Depends
from app.dependencies import get_current_user, get_db
from app.modules.freight.loads.schemas import LoadRequest
from app.modules.freight.loads.service import create_load_service, get_shipper_loads

router = APIRouter(prefix="/freight/loads", tags=["Freight - Shippers Loads"])

@router.post("")
async def post_load(req: LoadRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    load_id = await create_load_service(db, current_user["id"], req)
    return {"message": "Load posted successfully", "id": load_id}

@router.get("")
async def list_loads(current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_shipper_loads(db, current_user["id"])
