from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.order import Order
from app.models.quotation import Quotation
from app.models.request import ServiceRequest
from app.schemas.order import OrderOut
from app.core.security import get_current_user
from app.models.user import User

router = APIRouter(prefix="/api/orders", tags=["orders"])

@router.get("", response_model=list[OrderOut])
def list_orders(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    if user.role in ("admin", "professional"):
        return db.query(Order).order_by(Order.created_at.desc()).all()
    return db.query(Order).filter(Order.customer_id == user.id).order_by(Order.created_at.desc()).all()

@router.post("/accept-quote/{quote_id}", response_model=OrderOut)
def accept_quote(quote_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    q = db.query(Quotation).filter(Quotation.id == quote_id).first()
    if not q:
        raise HTTPException(404, "Quote not found")
    if q.status != "submitted":
        raise HTTPException(400, "Quote is not submitted")
    req = db.query(ServiceRequest).filter(ServiceRequest.id == q.request_id).first()
    if not req:
        raise HTTPException(404, "Request not found")
    if req.status in ("ordered", "cancelled"):
        raise HTTPException(400, "Request already finalised")
    q.status = "accepted"
    req.status = "ordered"
    order = Order(request_id=req.id, quote_id=q.id, customer_id=req.customer_id,
                  professional_id=q.professional_id, amount=q.total, currency=q.currency, status="confirmed")
    db.add(order)
    db.commit()
    db.refresh(order)
    return order

@router.get("/{oid}", response_model=OrderOut)
def get_order(oid: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    o = db.query(Order).filter(Order.id == oid).first()
    if not o:
        raise HTTPException(404, "Order not found")
    return o
