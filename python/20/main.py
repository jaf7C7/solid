from decimal import Decimal

from checkout import order_total
from quoters import Collection, Courier, RoyalMail

for subtotal in (Decimal("18.50"), Decimal("64.00")):
    print(f"basket £{subtotal}, 1.5kg:")
    for quoter in (RoyalMail(), Courier(), Collection()):
        try:
            print(f"  {quoter.name:<16} total £{order_total(subtotal, Decimal('1.5'), quoter)}")
        except TypeError as e:
            print(f"  {quoter.name:<16} error: {e}")
