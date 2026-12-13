from api import endpoint

PRODUCTS = {
    "MUG": {"name": "Mug", "price_pence": 899, "stock": 12},
    "TEE": {"name": "T-shirt", "price_pence": 1999, "stock": 0},
}


@endpoint(cache_seconds=30)
def get_product(user: str, sku: str) -> dict:
    product = PRODUCTS[sku]
    return {"sku": sku, **product, "in_stock": product["stock"] > 0}


@endpoint()
def quote(user: str, sku: str, qty: int) -> dict:
    if qty < 1:
        raise ValueError("qty must be at least 1")
    price = PRODUCTS[sku]["price_pence"] * qty
    discount = price // 10 if qty >= 10 else 0
    return {"sku": sku, "qty": qty, "total_pence": price - discount}
