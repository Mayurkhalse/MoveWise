from pydantic import BaseModel

class TruckRequest(BaseModel):
    vehicle_number: str
    vehicle_type: str
    capacity_kg: float
    capacity_volume_m3: float
