from collections import deque

from stats import summarise

print("list:", summarise([18.5, 19.0, 21.25, 22.0, 20.5]))

# Readings parsed lazily from a sensor log, which in production has millions
# of lines.
log = "18.5\n19.0\nERR\n21.25\n22.0\n20.5\n"
parsed = (float(line) for line in log.splitlines() if line != "ERR")
try:
    print("log:", summarise(parsed))
except TypeError as e:
    print("log: error:", e)

# The live dashboard keeps the last 3 readings in a ring buffer.
recent = deque([21.25, 22.0, 20.5], maxlen=3)
try:
    print("recent:", summarise(recent))
except TypeError as e:
    print("recent: error:", e)

print("recent, copied to a list:", summarise(list(recent)))
