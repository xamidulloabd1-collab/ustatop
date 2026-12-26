from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.quotation import Quotation
from app.schemas.quotation import QuoteCreate, QuoteOut
from app.core.security import get_current_user
from app.models.user import User

router = APIRouter(prefix="/api/quotations", tags=["quotations"])

@router.get("", response_model=list[QuoteOut])
def list_quotes(request_id: int | None = None, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    q = db.query(Quotation)
    if request_id:
        q = q.filter(Quotation.request_id == request_id)
    return q.order_by(Quotation.created_at.desc()).all()

@router.post("", response_model=QuoteOut)
def create_quote(data: QuoteCreate, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    subtotal = sum(i.qty * i.unit_price for i in data.items)
    q = Quotation(request_id=data.request_id, professional_id=1,
                  items=[i.model_dump() for i in data.items], subtotal=subtotal,
                  total=subtotal, duration_days=data.duration_days, terms=data.terms, status="submitted")
    db.add(q)
    db.commit()
    db.refresh(q)
    return q
