from decimal import Decimal

from quoters import ShippingQuoter

FREE_DELIVERY_FROM = Decimal("50.00")


def order_total(subtotal: Decimal, weight_kg: Decimal, quoter: ShippingQuoter) -> Decimal:
    delivery = Decimal("0.00") if subtotal >= FREE_DELIVERY_FROM else quoter.quote(weight_kg)
    return subtotal + delivery
