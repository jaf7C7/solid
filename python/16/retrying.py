import time
from collections.abc import Callable
from typing import TypeVar

T = TypeVar("T")

RETRYABLE = (ConnectionError, TimeoutError)


def with_retries(fn: Callable[[], T], attempts: int = 4, base_delay: float = 0.1, log: list[str] | None = None) -> T:
    """Calls fn, retrying with exponential backoff if it fails with a
    temporary error. Other errors, and the last failure, are raised."""
    for attempt in range(1, attempts + 1):
        try:
            return fn()
        except RETRYABLE as e:
            if attempt == attempts:
                raise
            delay = base_delay * 2 ** (attempt - 1)
            if log is not None:
                log.append(f"attempt {attempt} failed ({type(e).__name__}), waiting {delay:.1f}s")
            time.sleep(delay)
    raise AssertionError("unreachable")
