class InsufficientFunds(Exception):
    pass


class Ledger:
    def __init__(self, balances: dict[str, int]):
        self.balances = dict(balances)


class Transaction:
    """Groups ledger changes so they're applied together or not at all.

    Use it as a context manager. If the block raises, nothing is applied and
    the exception propagates to the caller.
    """

    def __init__(self, ledger: Ledger):
        self.ledger = ledger
        self.changes: dict[str, int] = {}
        self.status = "open"

    def __enter__(self) -> "Transaction":
        return self

    def balance(self, account: str) -> int:
        return self.ledger.balances.get(account, 0) + self.changes.get(account, 0)

    def debit(self, account: str, pence: int) -> None:
        if self.balance(account) < pence:
            raise InsufficientFunds(f"{account} has £{self.balance(account) / 100:.2f}")
        self.changes[account] = self.changes.get(account, 0) - pence

    def credit(self, account: str, pence: int) -> None:
        self.changes[account] = self.changes.get(account, 0) + pence

    def __exit__(self, exc_type, exc, tb) -> bool:
        if exc_type is None:
            for account, change in self.changes.items():
                self.ledger.balances[account] = self.ledger.balances.get(account, 0) + change
            self.status = "committed"
        else:
            self.status = "rolled back"
        return False


class BatchTransaction(Transaction):
    """Used by the nightly import, where one bad row mustn't stop the batch.
    Errors are recorded in .errors instead."""

    def __init__(self, ledger: Ledger):
        super().__init__(ledger)
        self.errors: list[str] = []

    def __exit__(self, exc_type, exc, tb) -> bool:
        super().__exit__(exc_type, exc, tb)
        if exc is not None:
            self.errors.append(str(exc))
        return True
