# SOLID exercises: JavaScript

Twenty more exercises, written in plain JavaScript using ES modules, with no
dependencies. They aren't translations of the Go exercises; each one is new
and leans on things JavaScript does differently: classes and `extends`,
Promises, iterators, duck typing, module singletons.

As before, each numbered directory violates exactly one SOLID principle, and
they're in no particular order. For each one:

1. Work out which principle is violated.
2. Explain why: point to the specific code and what goes wrong when the
   program has to change, be tested or be extended.
3. Refactor it to fix the violation without changing its behaviour, and
   without over-engineering it.

Every program runs with Node.js 22 or later:

```sh
cd js
node 07/main.js
```

## Tests

Each exercise has a test that runs its `main.js` and compares the output
with `testdata/output.golden`. It checks only what the program prints, so it
keeps working however much you restructure the modules:

```sh
node --test                                   # everything (or: npm test)
node --test '07/*.test.js'                    # one exercise
UPDATE_GOLDEN=1 node --test '07/*.test.js'    # accept the current output as the new golden file
```

The golden files capture current behaviour **exactly, bugs included**. If a
test fails after your refactor, read the diff:

- If you didn't mean to change behaviour, your refactor broke something.
- If the change is deliberate (you fixed a bug the violation caused, or made
  the extension that `main.js` tries actually work), accept it with
  `UPDATE_GOLDEN=1`.

Each `.answer` file says whether a correct fix should change the output.
You're encouraged to add your own `node:test` unit tests too.

## Checking your answer

Each directory has a hidden, base64-encoded `.answer` file. It names the
principle, explains the violation, sketches a fix and mentions any minor
secondary smells. Decode it only after you've committed to an answer:

```sh
base64 -d 07/.answer
```
