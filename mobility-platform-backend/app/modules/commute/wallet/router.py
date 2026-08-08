from fastapi import APIRouter, Depends, HTTPException
from app.dependencies import get_current_user, get_db
from app.modules.commute.wallet.schemas import TopupRequest
from app.modules.commute.wallet.service import get_wallet_balance, topup_wallet_service, get_wallet_txns

router = APIRouter(prefix="/commute/wallet", tags=["Commute - Wallet"])

@router.get("/balance")
async def get_balance(current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_wallet_balance(db, current_user["id"])

@router.post("/topup")
async def topup_wallet(req: TopupRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    new_balance = await topup_wallet_service(db, current_user["id"], req.amount)
    if new_balance is None:
        raise HTTPException(status_code=404, detail="Wallet not found")
    return {"message": "Topup successful", "new_balance": new_balance}

@router.get("/transactions")
async def get_transactions(current_user=Depends(get_current_user), db=Depends(get_db)):
    return await get_wallet_txns(db, current_user["id"])
