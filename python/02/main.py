from checkout import can_pay, describe, fee_pence
from methods import BankTransfer, Card, GiftVoucher, PayPal

methods = [
    Card("Visa", "4242"),
    Card("Amex", "0005"),
    BankTransfer("12-34-56", "87654321"),
    GiftVoucher("GIFT-7F3K-PQ2Z", 2500),
    PayPal("ada@example.com"),
]

for m in methods:
    try:
        print(f"{describe(m):<40} fee £{fee_pence(m, 4000) / 100:.2f}  can pay £40: {can_pay(m, 4000)}")
    except TypeError as e:
        print("error:", e)
