from orders import Order


def shipping_label(order: Order) -> str:
    """Returns the text printed on a parcel's address label."""
    if not isinstance(order, Order):
        raise TypeError("shipping_label needs an Order")
    a = order.customer.address
    return "\n".join([order.customer.name.upper(), a.line1, a.town.upper(), a.postcode.upper(), f"ref {order.id}"])
