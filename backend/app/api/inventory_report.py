from fastapi import APIRouter
from ..crud import product as product_crud
from ..schemas.product import ProductOut

router = APIRouter()

@router.get("/", response_model=list[ProductOut])
def inventory_report():
    """
    Trả về tất cả sản phẩm với stock hiện tại
    """
    return product_crud.get_products()
