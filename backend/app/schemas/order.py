from pydantic import BaseModel
from datetime import datetime

class OrderItemBase(BaseModel):
    product_id: int
    quantity: int

class OrderCreate(BaseModel):
    customer_id: int
    items: list[OrderItemBase]

class OrderOut(BaseModel):
    id: int
    customer_id: int
    created_at: datetime

    class Config:
        orm_mode = True
