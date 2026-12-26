from pydantic import BaseModel
from datetime import datetime

class RequestCreate(BaseModel):
    category_id: int
    service_id: int | None = None
    description: str
    region: str
    district: str | None = None
    budget_min: float | None = None
    budget_max: float | None = None
    preferred_date: str | None = None

class RequestOut(BaseModel):
    id: int
    customer_id: int
    category_id: int
    service_id: int | None = None
    description: str
    region: str
    district: str | None = None
    budget_min: float | None = None
    budget_max: float | None = None
    preferred_date: str | None = None
    status: str
    created_at: datetime
    class Config:
        from_attributes = True
