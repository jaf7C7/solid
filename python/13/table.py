def format_cell(column: str, value) -> str:
    if column in ("price", "total"):
        return f"£{value / 100:,.2f}"
    elif column == "qty":
        return str(value)
    elif column == "date":
        return value.strftime("%d %b %Y")
    elif column == "status":
        return value.upper()
    elif column in ("name", "customer"):
        return value
    raise ValueError(f"don't know how to format column {column!r}")


def right_aligned(column: str) -> bool:
    return column in ("price", "total", "qty")


def render_table(rows: list[dict], columns: list[str]) -> str:
    """Renders rows as a plain-text table with the given columns."""
    cells = [[format_cell(c, row[c]) for c in columns] for row in rows]
    headers = [c.capitalize() for c in columns]
    widths = [max(len(x) for x in [h] + [r[i] for r in cells]) for i, h in enumerate(headers)]

    def line(values: list[str]) -> str:
        parts = [
            v.rjust(w) if right_aligned(c) else v.ljust(w)
            for v, w, c in zip(values, widths, columns)
        ]
        return "  ".join(parts).rstrip()

    return "\n".join([line(headers), line(["-" * w for w in widths])] + [line(r) for r in cells])
