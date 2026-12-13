from bank import transfer
from ledger import BatchTransaction, Ledger, Transaction

for kind in (Transaction, BatchTransaction):
    ledger = Ledger({"alice": 5000, "bob": 1000})
    print(f"{kind.__name__}:")
    print("  ", transfer(ledger, kind, "alice", "bob", 2000))
    print("  ", transfer(ledger, kind, "bob", "alice", 9000))
    print("   balances:", ledger.balances)
