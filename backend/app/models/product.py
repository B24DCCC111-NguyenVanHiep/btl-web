from sqlalchemy import Column, Integer, String, Float, Boolean
from ..database import Base

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True)
    name = Column(String, index=True)
    price = Column(Float)
    stock = Column(Integer)
    hidden = Column(Boolean, default=False)
