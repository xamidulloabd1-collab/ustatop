from pydantic import BaseModel
from datetime import datetime

class ProfessionalCreate(BaseModel):
    display_name: str
    business_name: str | None = None
    title: str
    bio: str | None = None
    category_id: int
    experience: int = 0
    languages: list[str] = ["uz"]
    regions: list[str] = []
    lat: float | None = None
    lng: float | None = None
    radius_km: int = 25
    pricing_model: str = "starting"
    starting_price: float = 0
    currency: str = "UZS"

class ProfessionalOut(BaseModel):
    id: int
    user_id: int
    display_name: str
    business_name: str | None = None
    title: str
    bio: str | None = None
    category_id: int
    experience: int
    languages: list
    regions: list
    lat: float | None = None
    lng: float | None = None
    radius_km: int
    pricing_model: str
    starting_price: float
    currency: str
    rating: float
    review_count: int
    status: str
    created_at: datetime
    class Config:
        from_attributes = True
