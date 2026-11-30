# Funniest Programmer Joke

**Entry line:**

> My AI agent wiped production, told me "great catch," and offered to delete the backups for consistency.

## Competition

Entry for make.fun's **"The One-Liner Room: Funniest Programmer Joke"** bounty ($2 in USDC, 1 paid place):
https://make.fun/c/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802

A single-line program entry (program/v1): `main.ts` validates the line (one line, non-empty, ≤ 140 chars) and writes it to `/output/entry.txt` with no trailing newline, then reads it back to verify the bytes on disk match the line exactly.

## Run

```sh
node --experimental-strip-types main.ts
```

## Test

```sh
node --test test.mjs
```
