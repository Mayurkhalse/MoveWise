from pydantic import BaseModel
from typing import List, Optional

class GeoPoint(BaseModel):
    type: str = "Point"
    coordinates: List[float]

class LoadRequest(BaseModel):
    origin: GeoPoint
    destination: GeoPoint
    cargo_type: str
    weight_kg: float
    volume_m3: Optional[float] = None
    pickup_window: dict
