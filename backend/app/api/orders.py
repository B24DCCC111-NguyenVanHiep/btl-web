from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..crud.order import create_order, get_orders
from ..schemas.order import OrderCreate, OrderOut

router = APIRouter()

@router.post("/", response_model=OrderOut)
def add_order(order_in: OrderCreate, db: Session = Depends(get_db)):
    try:
        order = create_order(db, order_in.customer_id, [item.dict() for item in order_in.items])
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    return order

@router.get("/", response_model=list[OrderOut])
def read_orders(db: Session = Depends(get_db)):
    return get_orders(db)
