from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class CarpoolMatchResponse(BaseModel):
    id: str
    trip_id: str
    user_ids: List[str]
    co_commuter_name: str
    co_commuter_verification: str
    overlap_percentage: float
    time_window_diff_minutes: int
    status: str
    ride_code: Optional[str] = None
    estimated_cost: float
    created_at: datetime
