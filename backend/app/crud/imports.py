from sqlalchemy.orm import Session
from ..models.imports import Import, ImportItem
from ..models.product import Product

def create_import(db: Session, supplier: str, items: list[dict]):
    import_record = Import(supplier=supplier)
    db.add(import_record)
    db.commit()
    db.refresh(import_record)

    for item in items:
        product = db.query(Product).filter(Product.id == item['product_id']).first()
        if not product:
            continue
        product.stock += item['quantity']
        db.add(ImportItem(import_id=import_record.id, product_id=product.id, quantity=item['quantity']))
    db.commit()
    db.refresh(import_record)
    return import_record

def get_imports(db: Session):
    return db.query(Import).all()
