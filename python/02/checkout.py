from methods import BankTransfer, Card, GiftVoucher


def describe(method) -> str:
    """Returns how a payment method is shown on the order summary."""
    if isinstance(method, Card):
        return f"{method.brand} card ending {method.last4}"
    elif isinstance(method, BankTransfer):
        return f"Bank transfer from ****{method.account_number[-4:]}"
    elif isinstance(method, GiftVoucher):
        return f"Gift voucher {method.code[:4]}… (£{method.balance_pence / 100:.2f} left)"
    raise TypeError(f"unsupported payment method: {type(method).__name__}")


def fee_pence(method, amount_pence: int) -> int:
    """Returns the processing fee we pay for taking a payment."""
    if isinstance(method, Card):
        rate = 0.025 if method.brand == "Amex" else 0.014
        return round(amount_pence * rate) + 20
    elif isinstance(method, BankTransfer):
        return 0
    elif isinstance(method, GiftVoucher):
        return 0
    raise TypeError(f"unsupported payment method: {type(method).__name__}")


def can_pay(method, amount_pence: int) -> bool:
    if isinstance(method, GiftVoucher):
        return method.balance_pence >= amount_pence
    return True
