from pydantic import BaseModel
from datetime import datetime

class OrderOut(BaseModel):
    id: int
    request_id: int
    quote_id: int
    customer_id: int
    professional_id: int
    amount: float
    currency: str
    status: str
    scheduled_at: datetime | None = None
    created_at: datetime
    completed_at: datetime | None = None
    class Config:
        from_attributes = True

class ReviewCreate(BaseModel):
    rating: int
    text: str | None = None

class ReviewOut(BaseModel):
    id: int
    order_id: int
    professional_id: int
    rating: int
    text: str | None = None
    created_at: datetime
    class Config:
        from_attributes = True
