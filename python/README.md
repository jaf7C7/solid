# SOLID exercises: Python

Twenty exercises in Python, using only the standard library. They're new
problems, not translations of the other sets, and lean on Python's own
features: ABCs and `Protocol`s, dunder methods (`__eq__`/`__hash__`,
`__exit__`), subclassing built-ins, decorators, `Decimal`, generators and
`singledispatch`.

As before, each numbered directory violates exactly one SOLID principle, and
they're in no particular order. For each one:

1. Work out which principle is violated.
2. Explain why: point to the specific code and what goes wrong when the
   program has to change, be tested or be extended.
3. Refactor it to fix the violation without changing its behaviour, and
   without over-engineering it.

Every program runs with Python 3.11 or later. Run it from its own directory,
so its modules can import each other:

```sh
cd python/07
python main.py
```

## Tests

`test_outputs.py` runs each exercise's `main.py` and compares the output
with that exercise's `testdata/output.golden`. It checks only what the
program prints, so it keeps working however much you restructure the
modules. Run it from this directory:

```sh
cd python
python -m unittest                           # every exercise
python -m unittest -k 07                     # one exercise
UPDATE_GOLDEN=1 python -m unittest -k 07     # accept the current output as the new golden file
```

The golden files capture current behaviour **exactly, bugs included**. If a
test fails after your refactor, read the diff:

- If you didn't mean to change behaviour, your refactor broke something.
- If the change is deliberate (you fixed a bug the violation caused, or
  made the extension that `main.py` tries actually work), accept it with
  `UPDATE_GOLDEN=1`.

Each `.answer` file says whether a correct fix should change the output.

You're encouraged to add your own unit tests too. Because the directory
names aren't valid package names, run an exercise's own tests from inside
it, e.g. `cd 07 && python -m unittest`.

## Checking your answer

Each directory has a hidden, base64-encoded `.answer` file. It names the
principle, explains the violation, sketches a fix and mentions any minor
secondary smells. Decode it only after you've committed to an answer:

```sh
base64 -d 07/.answer
```
