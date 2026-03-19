from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

# CORS (important for React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Model
class Product(BaseModel):
    id: int
    name: str
    category: str
    price: float

# In-memory DB
products: List[Product] = []

# Get all products
@app.get("/products")
def get_products():
    return products

# Add product
@app.post("/products")
def add_product(product: Product):
    products.append(product)
    return {"message": "Product added"}

# Delete product
@app.delete("/products/{product_id}")
def delete_product(product_id: int):
    global products
    products = [p for p in products if p.id != product_id]
    return {"message": "Product deleted"}