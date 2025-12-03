from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from ..database import Base
from datetime import datetime

class Import(Base):
    __tablename__ = "imports"
    id = Column(Integer, primary_key=True, index=True)
    supplier = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    items = relationship("ImportItem", back_populates="import_record")

class ImportItem(Base):
    __tablename__ = "import_items"
    id = Column(Integer, primary_key=True, index=True)
    import_id = Column(Integer, ForeignKey("imports.id"))
    product_id = Column(Integer, ForeignKey("products.id"))
    quantity = Column(Integer)

    import_record = relationship("Import", back_populates="items")
