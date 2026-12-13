import math
import sqlite3

DB_PATH = "shop.db"


def setup() -> None:
    with sqlite3.connect(DB_PATH) as db:
        db.execute("CREATE TABLE IF NOT EXISTS products (sku TEXT PRIMARY KEY, name TEXT, price_pence INTEGER)")


def add_product(sku: str, name: str, price_pence: int) -> None:
    if price_pence <= 0:
        raise ValueError("price must be positive")
    with sqlite3.connect(DB_PATH) as db:
        db.execute("INSERT INTO products VALUES (?, ?, ?)", (sku, name, price_pence))


def apply_price_rise(percent: float, cap_pence: int) -> list[str]:
    """Raises every price by a percentage, rounding up to the next 99p
    ending, but by no more than cap_pence. Returns a line per change."""
    changes = []
    with sqlite3.connect(DB_PATH) as db:
        rows = db.execute("SELECT sku, price_pence FROM products ORDER BY sku").fetchall()
        for sku, old in rows:
            target = old * (1 + percent / 100)
            new = math.ceil((target + 1) / 100) * 100 - 1
            new = min(new, old + cap_pence)
            if new != old:
                db.execute("UPDATE products SET price_pence = ? WHERE sku = ?", (new, sku))
                changes.append(f"{sku}: £{old / 100:.2f} -> £{new / 100:.2f}")
    return changes


def price_list() -> list[str]:
    with sqlite3.connect(DB_PATH) as db:
        rows = db.execute("SELECT sku, name, price_pence FROM products ORDER BY sku").fetchall()
    return [f"{sku:<8} {name:<14} £{price / 100:.2f}" for sku, name, price in rows]
