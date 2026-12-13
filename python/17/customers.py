from dataclasses import dataclass


@dataclass
class Customer:
    id: str
    account_age_days: int
    orders: int
    reviews: int
    newsletter_clicks: int


def engagement_score(c: Customer) -> int:
    """Returns how engaged a customer is with the shop, from 0 to 100."""
    score = (
        min(c.account_age_days // 30, 24)
        + c.orders * 4
        + c.reviews * 3
        + c.newsletter_clicks * 5
    )
    return min(score, 100)
