from customers import Customer, engagement_score
from fraud import needs_manual_review
from marketing import vip_customers

customers = [
    Customer("regular", account_age_days=900, orders=14, reviews=3, newsletter_clicks=2),
    Customer("occasional", account_age_days=400, orders=3, reviews=0, newsletter_clicks=0),
    Customer("brand-new", account_age_days=2, orders=0, reviews=0, newsletter_clicks=0),
    Customer("new-clicker", account_age_days=3, orders=0, reviews=0, newsletter_clicks=7),
]

for c in customers:
    print(f"{c.id:<12} score {engagement_score(c):>3}")

print("VIPs:", ", ".join(vip_customers(customers)))

print("orders of £2,400:")
for c in customers:
    decision = "hold for manual review" if needs_manual_review(240_000, c) else "dispatch"
    print(f"  {c.id:<12} {decision}")
