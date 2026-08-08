from pydantic import BaseModel
from typing import List

class GeoPoint(BaseModel):
    type: str = "Point"
    coordinates: List[float]

class EmptyLegRequest(BaseModel):
    truck_id: str
    origin: GeoPoint
    destination: GeoPoint
    available_window: dict
    available_capacity_kg: float
