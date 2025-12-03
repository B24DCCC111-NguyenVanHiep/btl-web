from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..crud.imports import create_import, get_imports
from ..schemas.imports import ImportCreate, ImportOut

router = APIRouter()

@router.post("/", response_model=ImportOut)
def add_import(import_in: ImportCreate, db: Session = Depends(get_db)):
    import_record = create_import(db, import_in.supplier, [item.dict() for item in import_in.items])
    return import_record

@router.get("/", response_model=list[ImportOut])
def read_imports(db: Session = Depends(get_db)):
    return get_imports(db)
