from customers import Customer, engagement_score

REVIEW_ORDERS_OVER_PENCE = 50_000


def needs_manual_review(order_pence: int, customer: Customer) -> bool:
    """Large orders from customers we don't know well yet are checked by a
    person before they're dispatched."""
    return order_pence > REVIEW_ORDERS_OVER_PENCE and engagement_score(customer) < 30
