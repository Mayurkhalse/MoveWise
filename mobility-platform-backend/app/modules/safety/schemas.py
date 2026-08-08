from pydantic import BaseModel

class SOSRequest(BaseModel):
    trip_type: str
    trip_reference_id: str
    latitude: float
    longitude: float

class LiveShareRequest(BaseModel):
    trusted_contact_id: str
    trip_reference_id: str
