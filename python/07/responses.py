def content_type(headers: dict[str, str]) -> str:
    """Returns the media type of a response, without parameters."""
    return headers.get("Content-Type", "application/octet-stream").split(";")[0].strip()


def max_age(headers: dict[str, str]) -> int:
    """Returns how many seconds a response may be cached for."""
    for directive in headers.get("Cache-Control", "").split(","):
        name, _, value = directive.strip().partition("=")
        if name == "max-age" and value.isdigit():
            return int(value)
    return 0


def is_json(headers: dict[str, str]) -> bool:
    return "Content-Type" in headers and content_type(headers) == "application/json"
