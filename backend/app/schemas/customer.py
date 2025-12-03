from pydantic import BaseModel

class CustomerBase(BaseModel):
    code: str
    name: str
    year_of_birth: int
    address: str

class CustomerCreate(CustomerBase):
    pass

class CustomerUpdate(CustomerBase):
    pass

class CustomerOut(CustomerBase):
    id: int

    class Config:
        orm_mode = True
