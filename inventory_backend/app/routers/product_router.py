from fastapi import APIRouter, HTTPException
from typing import List
from app.schemas.Product_schema import ProductCreate, Product

router = APIRouter(
    prefix="/products",
    tags=["Products"]
)

# Temporary in-memory storage (database ki jagah)
fake_db = []

# Get All Products
@router.get("/", response_model=List[Product])
def get_products():
    return fake_db


# Create Product
@router.post("/", response_model=Product)
def create_product(product: ProductCreate):
    new_product = {
        "id": len(fake_db) + 1,
        "name": product.name,
        "price": product.price,
        "quantity": product.quantity
    }
    fake_db.append(new_product)
    return new_product


# Get Single Product
@router.get("/{product_id}", response_model=Product)
def get_product(product_id: int):
    for product in fake_db:
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")


# Delete Product
@router.delete("/{product_id}")
def delete_product(product_id: int):
    for product in fake_db:
        if product["id"] == product_id:
            fake_db.remove(product)
            return {"message": "Product deleted successfully"}
    raise HTTPException(status_code=404, detail="Product not found")