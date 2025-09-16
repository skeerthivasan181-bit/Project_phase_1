from fastapi import APIRouter, Query


router = APIRouter(prefix="/products", tags=["products"])


@router.get("")
def list_products(q: str | None = Query(None), category: str | None = Query(None)):
    # Placeholder multi-result response structure
    items = [
        {"id": 1, "name": "Sample Product A", "category": "general"},
        {"id": 2, "name": "Sample Product B", "category": "general"},
    ]
    return {"items": items, "query": q, "category": category}


@router.get("/{product_id}")
def get_product(product_id: int):
    return {"id": product_id, "name": f"Sample Product {product_id}", "category": "general"}



