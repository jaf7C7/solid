from api import metrics
from handlers import get_product, quote

ADA = {"x-api-key": "key-ada"}
SCRAPER = {"x-api-key": "key-scraper"}

calls = [
    (get_product, ADA, {"sku": "MUG"}, 0),
    (get_product, ADA, {"sku": "MUG"}, 5),
    (quote, ADA, {"sku": "MUG", "qty": 10}, 6),
    (quote, ADA, {"sku": "MUG", "qty": 0}, 7),
    (get_product, ADA, {"sku": "HAT"}, 70),
    (get_product, {}, {"sku": "MUG"}, 71),
    (get_product, SCRAPER, {"sku": "TEE"}, 80),
    (get_product, SCRAPER, {"sku": "MUG"}, 81),
    (get_product, SCRAPER, {"sku": "TEE"}, 82),
    (get_product, SCRAPER, {"sku": "MUG"}, 83),
    (get_product, SCRAPER, {"sku": "TEE"}, 84),
    (get_product, SCRAPER, {"sku": "MUG"}, 85),
]

for handler, headers, params, time in calls:
    status, body = handler({"headers": headers, "params": params, "time": time})
    print(f"t={time:<3} {handler.__name__}({params}) -> {status} {body}")

print("metrics:", dict(sorted(metrics.items())))
