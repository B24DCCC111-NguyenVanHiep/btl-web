from pydantic import BaseModel

class ProductBase(BaseModel):
    code: str
    name: str
    price: float
    stock: int

class ProductCreate(ProductBase):
    pass

class ProductUpdate(ProductBase):
    hidden: bool

class ProductOut(ProductBase):
    id: int
    hidden: bool

    class Config:
        orm_mode = True
