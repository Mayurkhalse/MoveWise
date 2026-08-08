from fastapi import APIRouter, Depends
from app.dependencies import get_db, get_current_user
from app.core.security import create_access_token
from app.core.otp import generate_otp
from app.modules.auth.schemas import RegisterRequest, LoginRequest, VerifyOtpRequest, TokenResponse, IDVerificationUploadRequest
from app.modules.auth.service import register_user, verify_otp_service, login_user, upload_verification_doc

router = APIRouter(prefix="/auth", tags=["Auth"])

@router.post("/register", response_model=TokenResponse)
async def register(req: RegisterRequest, db=Depends(get_db)):
    user = await register_user(db, req)
    token = create_access_token({"sub": user["id"]})
    return {"access_token": token, "token_type": "bearer", "user": user}

@router.post("/otp/send")
async def send_otp(phone_number: str):
    otp = generate_otp(phone_number)
    return {"message": "OTP sent successfully", "simulated_otp": otp}

@router.post("/otp/verify", response_model=TokenResponse)
async def verify_otp(req: VerifyOtpRequest, db=Depends(get_db)):
    user = await verify_otp_service(db, req)
    token = create_access_token({"sub": user["id"]})
    return {"access_token": token, "token_type": "bearer", "user": user}

@router.post("/login", response_model=TokenResponse)
async def login(req: LoginRequest, db=Depends(get_db)):
    user = await login_user(db, req)
    token = create_access_token({"sub": user["id"]})
    return {"access_token": token, "token_type": "bearer", "user": user}

@router.post("/id-verification/upload")
async def upload_document(req: IDVerificationUploadRequest, current_user=Depends(get_current_user), db=Depends(get_db)):
    doc_id = await upload_verification_doc(db, current_user["id"], req)
    return {"message": "Document uploaded and verified successfully", "document_id": doc_id}

@router.get("/id-verification/status")
async def verification_status(current_user=Depends(get_current_user)):
    return {"verification_status": current_user["verification_status"]}
