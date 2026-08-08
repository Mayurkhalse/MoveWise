from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class GeoPoint(BaseModel):
    type: str = "Point"
    coordinates: List[float] = Field(..., description="[longitude, latitude]")

class TripLeg(BaseModel):
    mode: str = Field(..., description="metro, bus, rickshaw, carpool, walk")
    start_point: GeoPoint
    end_point: GeoPoint
    start_time: datetime
    end_time: datetime
    gtfs_route_id: Optional[str] = None
    estimated_cost: float

class CreateTripRequest(BaseModel):
    origin: GeoPoint
    destination: GeoPoint
    preferred_start_time: datetime

class TripResponse(BaseModel):
    id: str
    user_id: str
    origin: GeoPoint
    destination: GeoPoint
    legs: List[TripLeg]
    status: str
    created_at: datetime
