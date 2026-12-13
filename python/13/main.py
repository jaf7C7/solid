from datetime import date

from table import render_table

orders = [
    {"date": date(2026, 3, 1), "customer": "Ada", "qty": 2, "total": 4598, "status": "shipped", "discount": 0.1},
    {"date": date(2026, 3, 3), "customer": "Grace", "qty": 12, "total": 125000, "status": "pending", "discount": 0.0},
    {"date": date(2026, 3, 4), "customer": "Linus", "qty": 1, "total": 999, "status": "cancelled", "discount": 0.25},
]

print(render_table(orders, ["date", "customer", "qty", "total", "status"]))
print()
try:
    print(render_table(orders, ["customer", "total", "discount"]))
except ValueError as e:
    print("error:", e)
