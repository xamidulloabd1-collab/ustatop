from pydantic import BaseModel

class CategoryOut(BaseModel):
    id: int
    slug: str
    name_uz: str
    name_ru: str
    name_en: str
    description_uz: str | None = None
    description_ru: str | None = None
    description_en: str | None = None
    icon: str
    order_index: int
    is_active: bool
    class Config:
        from_attributes = True

class CategoryCreate(BaseModel):
    slug: str
    name_uz: str
    name_ru: str
    name_en: str
    icon: str = "Wrench"
    order_index: int = 0
