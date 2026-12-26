from app.db.session import SessionLocal, engine, Base
from app.db import base  # noqa
from app.models.category import Category
from app.models.user import User
from app.models.professional import Professional
from app.core.security import hash_password

Base.metadata.create_all(bind=engine)

CATEGORIES = [
    ("santexnika", "Santexnika", "Сантехника", "Plumbing", "Wrench"),
    ("elektrik", "Elektrik", "Электрик", "Electrical", "Zap"),
    ("qurilish", "Qurilish", "Строительство", "Construction", "Hammer"),
    ("boyoqchilik", "Bo'yoqchilik", "Покраска", "Painting", "PaintBucket"),
    ("mebel", "Mebel", "Мебель", "Furniture", "Sofa"),
    ("duradgorlik", "Duradgorlik", "Столярные работы", "Carpentry", "TreePine"),
    ("konditsioner", "Konditsioner", "Кондиционеры", "Air Conditioning", "Wind"),
    ("texnika", "Maishiy texnika", "Бытовая техника", "Appliances", "WashingMachine"),
    ("tozalash", "Tozalash", "Уборка", "Cleaning", "Sparkles"),
    ("avtoservis", "Avtoservis", "Автосервис", "Auto Service", "Car"),
    ("kompyuter", "Kompyuter", "Компьютеры", "Computer", "Monitor"),
    ("reklama", "Tashqi reklama", "Наружная реклама", "Outdoor Advertising", "Megaphone"),
    ("yuk-tashish", "Yuk tashish", "Грузоперевозки", "Moving", "Truck"),
    ("bogdorchilik", "Bog'dorchilik", "Садоводство", "Gardening", "Sprout"),
    ("foto", "Foto va video", "Фото и видео", "Photo & Video", "Camera"),
]

def seed():
    db = SessionLocal()
    if db.query(Category).count() == 0:
        for i, (slug, uz, ru, en, icon) in enumerate(CATEGORIES, 1):
            db.add(Category(slug=slug, name_uz=uz, name_ru=ru, name_en=en,
                            description_uz=uz, description_ru=ru, description_en=en,
                            icon=icon, order_index=i))
        db.commit()
        print(f"✅ {len(CATEGORIES)} categories added")

    if db.query(User).filter(User.email == "demo@ustatop.uz").first() is None:
        user = User(email="demo@ustatop.uz", full_name="Demo Usta",
                    hashed_password=hash_password("demo1234"), role="professional",
                    language="uz", region="Toshkent shahri")
        db.add(user)
        db.commit()
        db.refresh(user)

        pro = Professional(
            user_id=user.id, display_name="Aziz Karimov", business_name="Aziz Santexnika",
            title="Santexnik", bio="10 yillik tajriba, tez va sifatli xizmat.",
            category_id=1, experience=10, languages=["uz", "ru"],
            regions=["Toshkent shahri", "Qarshi"], lat=41.3111, lng=69.2797,
            radius_km=25, pricing_model="starting", starting_price=80000, currency="UZS",
            rating=4.8, review_count=42, status="published")
        db.add(pro)
        db.commit()
        print("✅ Demo professional added")
    db.close()

if __name__ == "__main__":
    seed()
