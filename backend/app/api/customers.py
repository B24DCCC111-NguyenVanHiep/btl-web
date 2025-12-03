from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.customer import Customer
from ..schemas.customer import CustomerCreate, CustomerOut
from ..crud.customer import get_customers, get_customer, create_customer, update_customer

router = APIRouter()

@router.get("/", response_model=list[CustomerOut])
def read_customers(db: Session = Depends(get_db)):
    return get_customers(db)

@router.post("/", response_model=CustomerOut)
def add_customer(customer_in: CustomerCreate, db: Session = Depends(get_db)):
    customer = Customer(**customer_in.dict())
    return create_customer(db, customer)

@router.put("/{customer_id}", response_model=CustomerOut)
def edit_customer(customer_id: int, customer_in: CustomerCreate, db: Session = Depends(get_db)):
    customer = get_customer(db, customer_id)
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    for key, value in customer_in.dict().items():
        setattr(customer, key, value)
    return update_customer(db, customer)
