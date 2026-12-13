class Point:
    """A position on the map. Points are immutable and hashable, so they can
    be used in sets and as dictionary keys."""

    def __init__(self, x: float, y: float):
        self._x = x
        self._y = y

    @property
    def x(self) -> float:
        return self._x

    @property
    def y(self) -> float:
        return self._y

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Point) and (self.x, self.y) == (other.x, other.y)

    def __hash__(self) -> int:
        return hash((self.x, self.y))

    def __repr__(self) -> str:
        return f"Point({self.x}, {self.y})"


class Waypoint(Point):
    """A named point on a route."""

    def __init__(self, x: float, y: float, label: str):
        super().__init__(x, y)
        self._label = label

    @property
    def label(self) -> str:
        return self._label

    def __eq__(self, other: object) -> bool:
        return isinstance(other, Waypoint) and (self.x, self.y, self.label) == (other.x, other.y, other.label)

    def __repr__(self) -> str:
        return f"Waypoint({self.x}, {self.y}, {self.label!r})"
