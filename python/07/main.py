from headers import Headers
from responses import content_type, is_json, max_age


def describe(label: str, headers: dict[str, str]) -> None:
    print(f"{label}: type={content_type(headers)} json={is_json(headers)} max_age={max_age(headers)}")


plain = {"Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=300"}
describe("dict", plain)

received = Headers()
received["content-type"] = "application/json; charset=utf-8"
received["Cache-Control"] = "public, max-age=300"
describe("Headers", received)

copied = Headers(plain)
describe("Headers(dict)", copied)
try:
    print("copied['content-type'] =", copied["content-type"])
except KeyError as e:
    print("error: KeyError", e)
