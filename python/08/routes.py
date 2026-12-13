from geometry import Point


def distinct_stops(route: list[Point]) -> list[Point]:
    """Returns each place on the route once, in the order first visited."""
    return list(dict.fromkeys(route))


def visits(route: list[Point], place: Point) -> int:
    """Counts how many times the route passes through a place."""
    return sum(1 for p in route if p == place)
