from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.freight.fleet.schemas import TruckRequest
from app.modules.freight.fleet.service import register_owner_service, add_truck_service, get_fleet_trucks

router = APIRouter(prefix="/freight/fleet", tags=["Freight - Fleet Management"])

@router.post("/register")
async def register_fleet_owner(company_name: str, gst_number: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    oid, exists = await register_owner_service(db, current_user["id"], company_name, gst_number)
    if exists:
        return {"message": "Fleet owner already registered", "id": oid}
    return {"message": "Fleet owner registered successfully", "id": oid}

@router.post("/trucks")
async def add_truck(req: TruckRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    truck_id = await add_truck_service(db, current_user["id"], req)
    if not truck_id:
        raise HTTPException(status_code=400, detail="User is not registered as fleet owner")
    return {"message": "Truck added successfully", "id": truck_id}

@router.get("/trucks")
async def list_trucks(current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_fleet_trucks(db, current_user["id"])
