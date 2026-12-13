from abc import ABC, abstractmethod
from decimal import ROUND_HALF_UP, Decimal


class ShippingQuoter(ABC):
    name: str

    @abstractmethod
    def quote(self, weight_kg: Decimal) -> Decimal:
        """Returns the delivery price in pounds, as a Decimal rounded to the
        penny."""


class RoyalMail(ShippingQuoter):
    name = "Royal Mail"
    BANDS = [(Decimal("1"), Decimal("3.20")), (Decimal("2"), Decimal("4.65")), (Decimal("10"), Decimal("7.99"))]

    def quote(self, weight_kg: Decimal) -> Decimal:
        for limit, price in self.BANDS:
            if weight_kg <= limit:
                return price
        raise ValueError(f"{weight_kg}kg is too heavy for Royal Mail")


class Courier(ShippingQuoter):
    name = "Courier"

    def quote(self, weight_kg: Decimal) -> Decimal:
        return round(4.50 + float(weight_kg) * 1.20, 2)


class Collection(ShippingQuoter):
    name = "Click & collect"

    def quote(self, weight_kg: Decimal) -> Decimal:
        return Decimal("0.00").quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
