from pydantic import BaseModel

class NegotiationRequest(BaseModel):
    agreed_price: float
