from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.order import Order
from ..schemas.order import OrderOut

router = APIRouter()

@router.get("/{customer_id}", response_model=list[OrderOut])
def customer_history(customer_id: int, db: Session = Depends(get_db)):
    orders = db.query(Order).filter(Order.customer_id == customer_id).all()
    return orders
