from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.request import ServiceRequest
from app.schemas.request import RequestCreate, RequestOut
from app.core.security import get_current_user
from app.models.user import User

router = APIRouter(prefix="/api/requests", tags=["requests"])

@router.get("", response_model=list[RequestOut])
def list_requests(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    if user.role in ("admin", "professional"):
        return db.query(ServiceRequest).order_by(ServiceRequest.created_at.desc()).all()
    return db.query(ServiceRequest).filter(ServiceRequest.customer_id == user.id).order_by(ServiceRequest.created_at.desc()).all()

@router.post("", response_model=RequestOut)
def create_request(data: RequestCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    r = ServiceRequest(customer_id=user.id, **data.model_dump())
    db.add(r)
    db.commit()
    db.refresh(r)
    return r

@router.get("/{rid}", response_model=RequestOut)
def get_request(rid: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    r = db.query(ServiceRequest).filter(ServiceRequest.id == rid).first()
    if not r:
        raise HTTPException(404, "Request not found")
    return r
