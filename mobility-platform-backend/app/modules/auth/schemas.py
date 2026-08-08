from pydantic import BaseModel, Field
from typing import Optional, List
from enum import Enum

class UserRole(str, Enum):
    passenger = "passenger"
    fleet_owner = "fleet_owner"
    corporate_admin = "corporate_admin"
    admin = "admin"

class VerificationStatus(str, Enum):
    unverified = "unverified"
    phone_verified = "phone_verified"
    id_verified = "id_verified"

class GeoLocation(BaseModel):
    type: str = "Point"
    coordinates: List[float] = Field(..., description="[longitude, latitude]")

class RegisterRequest(BaseModel):
    phone_number: str
    full_name: str
    password: Optional[str] = None
    role: UserRole = UserRole.passenger
    home_location: Optional[GeoLocation] = None
    work_location: Optional[GeoLocation] = None

class LoginRequest(BaseModel):
    phone_number: str
    password: Optional[str] = None

class VerifyOtpRequest(BaseModel):
    phone_number: str
    otp: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: dict

class IDVerificationUploadRequest(BaseModel):
    document_type: str = Field(..., description="aadhaar, driving_license, pan, vehicle_rc, gst")
    document_number: str
    file_url: str
