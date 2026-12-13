from collections.abc import Callable

# (minute of the day, target °C) from that time onwards.
SCHEDULE = [(6 * 60 + 30, 20.0), (9 * 60, 16.0), (17 * 60, 21.0), (22 * 60 + 30, 15.0)]
BOOST_TARGET = 22.0
HYSTERESIS = 0.5


class Thermostat:
    """The heating controller in the hallway."""

    def __init__(self, write_serial: Callable[[bytes], None]):
        self.write_serial = write_serial
        self.heating = False
        self.boost_until: int | None = None

    def target_at(self, minute: int) -> float:
        if self.boost_until is not None and minute < self.boost_until:
            return BOOST_TARGET
        target = SCHEDULE[-1][1]
        for start, temp in SCHEDULE:
            if minute >= start:
                target = temp
        return target

    def boost(self, minute: int, minutes: int = 60) -> None:
        self.boost_until = minute + minutes

    def tick(self, minute: int, room_temp: float) -> str:
        target = self.target_at(minute)
        if self.heating:
            want_heat = room_temp < target + HYSTERESIS
        else:
            want_heat = room_temp < target - HYSTERESIS
        if want_heat != self.heating:
            self.heating = want_heat
            self.write_serial(self._relay_frame(want_heat))
        return self._display(minute, room_temp, target)

    def _relay_frame(self, on: bool) -> bytes:
        # STX, relay command, state, checksum, ETX
        payload = bytes([0x02, 0x52, 0x01 if on else 0x00])
        return payload + bytes([sum(payload) & 0xFF, 0x03])

    def _display(self, minute: int, room_temp: float, target: float) -> str:
        flame = "*" if self.heating else " "
        boost = " BOOST" if target == BOOST_TARGET else ""
        return f"{minute // 60:02d}:{minute % 60:02d}  {room_temp:4.1f}C -> {target:4.1f}C {flame}{boost}"
