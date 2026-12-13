from collections.abc import Sequence


def summarise(readings: Sequence[float]) -> dict[str, float]:
    """Returns the count, mean, minimum and maximum of some readings."""
    if not isinstance(readings, Sequence):
        raise TypeError(f"readings must be a sequence, not {type(readings).__name__}")
    if len(readings) == 0:
        raise ValueError("no readings")

    low = high = readings[0]
    total = 0.0
    for r in readings:
        total += r
        low = min(low, r)
        high = max(high, r)
    return {"count": len(readings), "mean": round(total / len(readings), 2), "min": low, "max": high}
