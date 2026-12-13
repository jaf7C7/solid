import json
from urllib.request import urlopen

STOCK_API = "http://localhost:8099/v1/stock"


def available(sku: str) -> int:
    """Asks the warehouse stock service how many of an item are available."""
    with urlopen(f"{STOCK_API}/{sku}", timeout=2) as response:
        return json.load(response)["available"]
