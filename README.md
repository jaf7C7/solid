# SOLID exercises

Two independent sets of exercises for practising the SOLID principles (Single
Responsibility, Open/Closed, Liskov Substitution, Interface Segregation and
Dependency Inversion):

| Directory | Language | Exercises | Requirements |
|---|---|---|---|
| [`go/`](go/README.md) | Go | 20 | Go 1.22+ |
| [`js/`](js/README.md) | JavaScript (ES modules) | 20 | Node.js 22+ |

Every exercise is a small program that violates exactly one principle, with
four exercises per principle in each set. The exercises are numbered in random
order, and nothing but the code itself hints at which principle is involved.
The JavaScript exercises are new problems, not translations of the Go ones.

For each exercise:

1. Work out which principle is violated.
2. Explain why: point to the specific code and what goes wrong when the program
   has to change, be tested or be extended.
3. Refactor it to fix the violation without changing its behaviour, and without
   over-engineering it.

Each exercise also has:

- **A golden-output test** that checks what the program prints, as a safety
  net while you refactor. It records current behaviour, bugs included, so a
  correct fix sometimes changes the expected output on purpose.
- **A hidden `.answer` file**, base64-encoded so you don't see it by
  accident. Decode it only after you've committed to an answer, e.g.
  `base64 -d go/07/.answer`.

See each set's README for how to run the programs and tests.
