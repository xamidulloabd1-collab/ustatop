from pydantic import BaseModel
from datetime import datetime

class QuoteItem(BaseModel):
    description: str
    qty: float
    unit_price: float

class QuoteCreate(BaseModel):
    request_id: int
    items: list[QuoteItem]
    duration_days: int = 7
    terms: str | None = None

class QuoteOut(BaseModel):
    id: int
    request_id: int
    professional_id: int
    items: list
    subtotal: float
    discount: float
    tax: float
    total: float
    currency: str
    duration_days: int
    status: str
    created_at: datetime
    class Config:
        from_attributes = True
