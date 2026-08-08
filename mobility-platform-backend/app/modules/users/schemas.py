from pydantic import BaseModel
from typing import Optional

class TrustedContactSchema(BaseModel):
    name: str
    phone_number: str
    relationship: Optional[str] = None
