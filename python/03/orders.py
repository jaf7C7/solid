from dataclasses import dataclass


@dataclass
class Address:
    line1: str
    town: str
    postcode: str


@dataclass
class Customer:
    id: str
    name: str
    email: str
    address: Address


@dataclass
class Payment:
    method: str
    reference: str
    amount_pence: int


@dataclass
class Order:
    id: str
    customer: Customer
    items: list[tuple[str, int]]
    payment: Payment
    placed_on: str
