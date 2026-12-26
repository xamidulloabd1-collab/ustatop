from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.professional import Professional
from app.schemas.professional import ProfessionalCreate, ProfessionalOut

router = APIRouter(prefix="/api/professionals", tags=["professionals"])

@router.get("", response_model=list[ProfessionalOut])
def list_professionals(q: str | None = Query(None), category_id: int | None = Query(None),
                       region: str | None = Query(None), limit: int = Query(50, le=200),
                       db: Session = Depends(get_db)):
    query = db.query(Professional).filter(Professional.status == "published")
    if category_id:
        query = query.filter(Professional.category_id == category_id)
    if q:
        like = f"%{q}%"
        query = query.filter((Professional.display_name.ilike(like)) | (Professional.title.ilike(like)) | (Professional.bio.ilike(like)))
    if region:
        query = query.filter(Professional.regions.like(f'%"{region}"%'))
    return query.limit(limit).all()

@router.get("/{pid}", response_model=ProfessionalOut)
def get_professional(pid: int, db: Session = Depends(get_db)):
    p = db.query(Professional).filter(Professional.id == pid).first()
    if not p:
        raise HTTPException(404, "Professional not found")
    return p

@router.post("", response_model=ProfessionalOut)
def create_professional(data: ProfessionalCreate, db: Session = Depends(get_db)):
    p = Professional(user_id=1, **data.model_dump())
    db.add(p)
    db.commit()
    db.refresh(p)
    return p
