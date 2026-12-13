from labels import shipping_label
from orders import Address, Customer, Order, Payment

order = Order(
    id="ORD-1042",
    customer=Customer("c7", "Ada Lovelace", "ada@example.com", Address("12 St James's Square", "London", "sw1y 4jh")),
    items=[("Notebook", 2)],
    payment=Payment("card", "ch_9f2", 1998),
    placed_on="2026-03-05",
)
print(shipping_label(order))
print("---")

# The returns team posts free replacement parts to people who aren't
# customers and have no order. To print a label, they make up a fake order.
recipient = Address("1 Infinite Loop", "Cupertino", "CA 95014")
fake = Order(
    id="RET-77",
    customer=Customer("n/a", "Grace Hopper", "n/a", recipient),
    items=[],
    payment=Payment("none", "n/a", 0),
    placed_on="n/a",
)
print(shipping_label(fake))
