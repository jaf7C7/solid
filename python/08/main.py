from geometry import Point, Waypoint
from routes import distinct_stops, visits

route = [Point(0, 0), Point(2, 3), Point(5, 1), Point(2, 3), Point(0, 0)]
print("Point route:")
print("  distinct stops:", distinct_stops(route))
print("  visits to (2, 3):", visits(route, Point(2, 3)))

named = [Waypoint(0, 0, "home"), Waypoint(2, 3, "cafe"), Waypoint(5, 1, "park"), Waypoint(2, 3, "cafe")]
print("Waypoint route:")
print("  visits to (2, 3):", visits(named, Point(2, 3)))
print("  Waypoint(2, 3, 'cafe') == Point(2, 3):", Waypoint(2, 3, "cafe") == Point(2, 3))
try:
    print("  distinct stops:", distinct_stops(named))
except TypeError as e:
    print("  error:", e)
