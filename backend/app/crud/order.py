from sqlalchemy.orm import Session
from ..models.order import Order, OrderItem
from ..models.product import Product

def create_order(db: Session, customer_id: int, items: list[dict]):
    order = Order(customer_id=customer_id)
    db.add(order)
    db.commit()
    db.refresh(order)

    for item in items:
        product = db.query(Product).filter(Product.id == item['product_id']).first()
        if not product:
            continue
        if product.stock < item['quantity']:
            raise Exception(f"Not enough stock for product {product.name}")
        product.stock -= item['quantity']
        db.add(OrderItem(order_id=order.id, product_id=product.id, quantity=item['quantity']))
    db.commit()
    db.refresh(order)
    return order

def get_orders(db: Session):
    return db.query(Order).all()
