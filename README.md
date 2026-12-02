# Advent of code

## New day

```bash
npm run new            # today's puzzle
npm run new -- 7       # day 7 of the current year
npm run new -- 7 2025  # day 7 of 2025
```

Creates `src/<year>/day<N>.ts`, `src/<year>/day<N>.spec.ts` and `assets/<year>/day<N>.txt` (never overwrites),
and adds a `test:<year>` npm script the first time a year is used.

To have the input downloaded too, copy `.env.example` to `.env` and fill in `AOC_SESSION`
(the `session` cookie from adventofcode.com). Without it, the asset file is created empty for pasting.

Generated tests are `it.todo`: they run and show the actual value without failing the suite.
Fill in the expected value and drop `.todo` once the answer is accepted.
