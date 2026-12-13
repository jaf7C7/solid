from urllib.error import URLError

from stock_service import available

MAX_PER_ORDER = 10


def check_basket(lines: list[tuple[str, int]]) -> list[str]:
    """Returns a message for every basket line that can't be fulfilled."""
    problems = []
    for sku, qty in lines:
        if qty > MAX_PER_ORDER:
            problems.append(f"{sku}: you can order at most {MAX_PER_ORDER}")
            continue
        try:
            have = available(sku)
        except URLError as e:
            problems.append(f"{sku}: couldn't check stock ({type(e.reason).__name__})")
            continue
        if have == 0:
            problems.append(f"{sku}: out of stock")
        elif have < qty:
            problems.append(f"{sku}: only {have} left")
    return problems
