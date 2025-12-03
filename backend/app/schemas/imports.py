from pydantic import BaseModel
from datetime import datetime

class ImportItemBase(BaseModel):
    product_id: int
    quantity: int

class ImportCreate(BaseModel):
    supplier: str
    items: list[ImportItemBase]

class ImportOut(BaseModel):
    id: int
    supplier: str
    created_at: datetime

    class Config:
        orm_mode = True
