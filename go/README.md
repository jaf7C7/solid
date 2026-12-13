# SOLID exercises: Go

Each numbered directory has a small Go program that violates exactly one SOLID
principle (Single Responsibility, Open/Closed, Liskov Substitution, Interface
Segregation or Dependency Inversion). The exercises are in no particular order.

For each one:

1. Work out which principle is violated.
2. Explain why: point to the specific code and what goes wrong when the program
   has to change, be tested or be extended.
3. Refactor it to fix the violation without changing its behaviour, and without
   over-engineering it.

Every program uses only the standard library and needs Go 1.22 or later. Run
commands from this directory:

```sh
cd go
go run ./07
```

## Tests

Each exercise has a test that runs its `main` and compares the output with
`testdata/output.golden`. It checks only what the program prints, so it keeps
working however much you restructure the code inside:

```sh
go test ./...        # everything
go test ./07         # one exercise
go test ./07 -update # accept the current output as the new golden file
```

The golden files capture current behaviour **exactly, bugs included**. If a
test fails after your refactor, read the diff:

- If you didn't mean to change behaviour, your refactor broke something.
- If the change is deliberate (you fixed a bug the violation caused, or
  reworded an error), accept it with `-update`.

Some correct fixes *do* change the output; the `.answer` file says so when that
happens. You're encouraged to add your own unit tests too. Making the code
easy to test is often the point of the refactor.

The shared test helper lives in `internal/testutil`; it isn't part of any
exercise.

## Checking your answer

Each directory has a hidden, base64-encoded `.answer` file. It names the
principle, explains the violation, sketches a fix and mentions any minor
secondary smells. Decode it only after you've committed to an answer:

```sh
base64 -d 07/.answer
```
