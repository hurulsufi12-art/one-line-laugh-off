# One-Line Laugh-Off

One funny line for the make.fun One-Line Laugh-Off bounty: a single line, short enough to read in a breath, that lands as a complete joke on its own.

[![u-kangdanker-the-one-line-laugh-off-2ad8b2c9](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![rank](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/hurulsufi12-art/one-line-laugh-off/rank.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)
[![reward](https://make.fun/badge/u-kangdanker-the-one-line-laugh-off-2ad8b2c9/hurulsufi12-art/one-line-laugh-off/reward.svg)](https://make.fun/bounty/u-kangdanker-the-one-line-laugh-off-2ad8b2c9)

## Entry

`main.ts` (Node 22, stdlib only) writes one funny line to `/output/entry.txt`:

> My password is so strong even I can't log in, which makes it the most secure account I don't own.

## Tests

Run `node test.mjs` — it checks the gate (1–200 chars, UTF-8, not whitespace-only, one line) for every draft, runs `main.ts` and verifies the output byte-for-byte, and checks the edge cases (empty, 201 chars, whitespace-only, two lines).
