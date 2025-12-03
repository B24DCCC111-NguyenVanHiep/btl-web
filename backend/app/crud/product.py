from sqlalchemy.orm import Session
from ..models.product import Product

def get_products(db: Session):
    return db.query(Product).all()

def get_product(db: Session, product_id: int):
    return db.query(Product).filter(Product.id == product_id).first()

def create_product(db: Session, product: Product):
    db.add(product)
    db.commit()
    db.refresh(product)
    return product

def update_product(db: Session, product: Product):
    db.commit()
    db.refresh(product)
    return product

def toggle_product_hidden(db: Session, product: Product):
    product.hidden = not product.hidden
    db.commit()
    db.refresh(product)
    return product
