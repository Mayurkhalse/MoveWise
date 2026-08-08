from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.safety.schemas import SOSRequest, LiveShareRequest
from app.modules.safety.service import trigger_emergency_sos, resolve_sos_alert, start_live_share_service, stop_live_share_service

router = APIRouter(prefix="/safety", tags=["Safety"])

@router.post("/sos/trigger")
async def trigger_sos(req: SOSRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    sos_id = await trigger_emergency_sos(db, current_user["id"], req)
    return {"message": "SOS Alert triggered and broadcasts dispatched successfully", "sos_id": sos_id}

@router.post("/sos/{sos_id}/resolve")
async def resolve_sos(sos_id: str, current_user=Depends(get_current_user), db=Depends(get_db)):
    await resolve_sos_alert(db, sos_id, current_user["id"])
    return {"message": "SOS alert resolved successfully"}

@router.post("/live-share/start")
async def start_live_share(req: LiveShareRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    token, share_id = await start_live_share_service(db, current_user["id"], req)
    return {"message": "Live location sharing activated", "share_token": token, "share_id": share_id}

@router.post("/live-share/{share_id}/stop")
async def stop_live_share(share_id: str, db=Depends(get_db)):
    await stop_live_share_service(db, share_id)
    return {"message": "Live location sharing stopped"}
