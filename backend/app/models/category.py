from sqlalchemy import String, Integer, Boolean
from sqlalchemy.orm import Mapped, mapped_column
from app.db.session import Base


class Category(Base):
    __tablename__ = "categories"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    slug: Mapped[str] = mapped_column(String(64), unique=True, index=True)
    name_uz: Mapped[str] = mapped_column(String(128))
    name_ru: Mapped[str] = mapped_column(String(128))
    name_en: Mapped[str] = mapped_column(String(128))
    description_uz: Mapped[str | None] = mapped_column(String(512), nullable=True)
    description_ru: Mapped[str | None] = mapped_column(String(512), nullable=True)
    description_en: Mapped[str | None] = mapped_column(String(512), nullable=True)
    icon: Mapped[str] = mapped_column(String(64), default="Wrench")
    order_index: Mapped[int] = mapped_column(Integer, default=0)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
