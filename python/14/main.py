from thermostat import Thermostat

sent: list[str] = []
t = Thermostat(write_serial=lambda frame: sent.append(frame.hex(" ")))

readings = [
    (6 * 60, 15.0),
    (6 * 60 + 30, 15.2),
    (7 * 60, 19.0),
    (7 * 60 + 30, 20.6),
    (9 * 60, 20.1),
    (13 * 60, 16.8),
    (13 * 60 + 5, 16.8),
    (17 * 60, 17.0),
    (18 * 60, 21.6),
    (22 * 60 + 30, 21.0),
]

for minute, temp in readings:
    if minute == 13 * 60 + 5:
        t.boost(minute)
    print(t.tick(minute, temp))

print("relay frames sent:")
for frame in sent:
    print(" ", frame)
