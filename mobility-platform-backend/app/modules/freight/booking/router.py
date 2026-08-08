from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.freight.booking.schemas import NegotiationRequest
from app.modules.freight.booking.service import confirm_freight_match_service, get_freight_bookings_list

router = APIRouter(prefix="/freight/bookings", tags=["Freight - Booking & Pricing"])

@router.post("/confirm-match/{match_id}")
async def confirm_match(match_id: str, req: NegotiationRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    booking_id = await confirm_freight_match_service(db, current_user["id"], match_id, req.agreed_price)
    if not booking_id:
        raise HTTPException(status_code=404, detail="Match not found")
    return {"message": "Freight booking confirmed", "booking_id": booking_id}

@router.get("")
async def list_bookings(db=Depends(get_db)):
    return await get_freight_bookings_list(db)
