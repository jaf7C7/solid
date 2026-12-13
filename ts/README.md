# SOLID exercises: TypeScript

Twenty exercises in TypeScript. They're new problems, not translations of
the Go or JavaScript sets, and several rely on TypeScript itself:
discriminated unions, generic constraints, structural typing, `Pick`,
method parameter bivariance, and `readonly`.

As before, each numbered directory violates exactly one SOLID principle, and
they're in no particular order. For each one:

1. Work out which principle is violated.
2. Explain why: point to the specific code and what goes wrong when the
   program has to change, be tested or be extended.
3. Refactor it to fix the violation without changing its behaviour, and
   without over-engineering it.

## Running

The code runs directly on Node.js's built-in type stripping, so there's no
build step. You need Node.js 22.18 or later (tested on 22, 24 and 26):

```sh
cd ts
node 07/main.ts
```

Type stripping only *removes* types, so the code avoids TypeScript features
that need compiling (`enum`, `namespace`, constructor parameter properties)
and imports files with their `.ts` extension. Keep to the same rules when
you refactor; `tsconfig.json` enforces them.

## Type checking

Node doesn't check types. Some of these violations only show up in the type
system, so it's worth type-checking as you refactor. That needs TypeScript,
which is the only thing to install:

```sh
npm install
npm run typecheck
```

## Tests

Each exercise has a test that runs its `main.ts` and compares the output
with `testdata/output.golden`. It checks only what the program prints, so it
keeps working however much you restructure the modules. No install is
needed:

```sh
node --test                                   # everything (or: npm test)
node --test '07/*.test.ts'                    # one exercise
UPDATE_GOLDEN=1 node --test '07/*.test.ts'    # accept the current output as the new golden file
```

The golden files capture current behaviour **exactly, bugs included**. If a
test fails after your refactor, read the diff:

- If you didn't mean to change behaviour, your refactor broke something.
- If the change is deliberate (you fixed a bug the violation caused),
  accept it with `UPDATE_GOLDEN=1`.

Each `.answer` file says whether a correct fix should change the output.
You're encouraged to add your own `node:test` unit tests (`*.test.ts`)
too.

## Checking your answer

Each directory has a hidden, base64-encoded `.answer` file. It names the
principle, explains the violation, sketches a fix and mentions any minor
secondary smells. Decode it only after you've committed to an answer:

```sh
base64 -d 07/.answer
```
