from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.product import Product
from ..schemas.product import ProductCreate, ProductOut
from ..crud.product import get_products, get_product, create_product, update_product, toggle_product_hidden

router = APIRouter()

@router.get("/", response_model=list[ProductOut])
def read_products(db: Session = Depends(get_db)):
    return get_products(db)

@router.post("/", response_model=ProductOut)
def add_product(product_in: ProductCreate, db: Session = Depends(get_db)):
    product = Product(**product_in.dict())
    return create_product(db, product)

@router.put("/{product_id}", response_model=ProductOut)
def edit_product(product_id: int, product_in: ProductCreate, db: Session = Depends(get_db)):
    product = get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    for key, value in product_in.dict().items():
        setattr(product, key, value)
    return update_product(db, product)

@router.patch("/toggle/{product_id}", response_model=ProductOut)
def toggle_hidden(product_id: int, db: Session = Depends(get_db)):
    product = get_product(db, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return toggle_product_hidden(db, product)
