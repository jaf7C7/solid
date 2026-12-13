from collections.abc import Callable

from ledger import InsufficientFunds, Ledger, Transaction


def transfer(ledger: Ledger, new_transaction: Callable[[Ledger], Transaction], src: str, dst: str, pence: int) -> str:
    """Moves money between accounts and returns a message for the customer."""
    try:
        with new_transaction(ledger) as tx:
            tx.debit(src, pence)
            tx.credit(dst, pence)
    except InsufficientFunds as e:
        return f"declined: {e}"
    return f"sent £{pence / 100:.2f} from {src} to {dst}"
