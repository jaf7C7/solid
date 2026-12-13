import functools
import json
from collections import Counter, defaultdict

API_KEYS = {"key-ada": "ada", "key-scraper": "scraper"}
REQUESTS_PER_MINUTE = 5

_recent_calls: dict[str, list[float]] = defaultdict(list)
_cache: dict[tuple[str, str], tuple[float, str]] = {}
metrics: Counter[str] = Counter()


def endpoint(cache_seconds: int = 0):
    """Turns a plain function into an API endpoint.

    The wrapped function receives the caller's user name and the request
    parameters, and returns a JSON-serialisable result. The endpoint returns
    (status, body).
    """

    def decorate(fn):
        @functools.wraps(fn)
        def handle(request: dict) -> tuple[int, str]:
            metrics[f"{fn.__name__}.requests"] += 1

            user = API_KEYS.get(request["headers"].get("x-api-key", ""))
            if user is None:
                metrics[f"{fn.__name__}.401"] += 1
                return 401, json.dumps({"error": "invalid API key"})

            now = request["time"]
            recent = [t for t in _recent_calls[user] if now - t < 60]
            if len(recent) >= REQUESTS_PER_MINUTE:
                metrics[f"{fn.__name__}.429"] += 1
                return 429, json.dumps({"error": "rate limit exceeded"})
            _recent_calls[user] = recent + [now]

            key = (fn.__name__, json.dumps(request["params"], sort_keys=True))
            if cache_seconds and key in _cache and now - _cache[key][0] < cache_seconds:
                metrics[f"{fn.__name__}.cache_hits"] += 1
                return 200, _cache[key][1]

            try:
                result = fn(user=user, **request["params"])
            except KeyError as e:
                metrics[f"{fn.__name__}.404"] += 1
                return 404, json.dumps({"error": f"not found: {e.args[0]}"})
            except ValueError as e:
                metrics[f"{fn.__name__}.400"] += 1
                return 400, json.dumps({"error": str(e)})

            body = json.dumps(result, sort_keys=True)
            if cache_seconds:
                _cache[key] = (now, body)
            return 200, body

        return handle

    return decorate
