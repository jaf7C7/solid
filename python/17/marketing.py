from customers import Customer, engagement_score


def vip_customers(customers: list[Customer]) -> list[str]:
    """Customers who get early access to sales."""
    return [c.id for c in customers if engagement_score(c) >= 40]
