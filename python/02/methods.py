from dataclasses import dataclass


@dataclass
class Card:
    brand: str
    last4: str


@dataclass
class BankTransfer:
    sort_code: str
    account_number: str


@dataclass
class GiftVoucher:
    code: str
    balance_pence: int


@dataclass
class PayPal:
    email: str
