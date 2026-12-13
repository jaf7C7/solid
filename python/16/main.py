import time

from retrying import with_retries


def flaky(failures: list[Exception], result: str):
    """Returns a function that raises each of failures in turn, then succeeds."""
    remaining = list(failures)

    def call() -> str:
        if remaining:
            raise remaining.pop(0)
        return result

    return call


cases = {
    "works first time": flaky([], "ok"),
    "two blips": flaky([ConnectionError(), TimeoutError()], "ok after retries"),
    "bad request": flaky([ValueError("invalid SKU")], "never"),
    "service down": flaky([ConnectionError()] * 10, "never"),
}

start = time.monotonic()
for name, fn in cases.items():
    log: list[str] = []
    try:
        outcome = with_retries(fn, log=log)
    except Exception as e:
        outcome = f"gave up: {type(e).__name__}"
    print(f"{name}: {outcome}")
    for line in log:
        print(f"    {line}")

elapsed = time.monotonic() - start
print(f"took at least 0.9 seconds: {elapsed >= 0.9}")
