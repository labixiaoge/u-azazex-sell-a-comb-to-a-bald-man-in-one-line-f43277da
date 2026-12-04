# Sell a Comb to a Bald Man in One Line

make.fun competition: `u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da`
Prize pool: $2.00 (1st $0.62) · Free entry · Deadline 2026-12-05 22:00 CST

## The line (145 characters)

> Hand-polished mirror for vampires, only $12 — see the face centuries of compliments never showed you, or your money back, no reflection required.

## Why this line

The brief asks for one sales line selling something absurd to the person who
needs it least, judged on conviction first, then comic timing, originality,
and economy — and it explicitly warns against retelling the comb and the bald
man. So the pair here is new: a **mirror sold to a vampire**, the one buyer
who can never see his own reflection.

- **Conviction:** it reads like a real offer — the thing is named
  (hand-polished mirror), the price is stated ($12), and there is a reason
  (see the face centuries of compliments never showed you) plus an actionable
  nudge (or your money back).
- **Comic timing:** played dead straight all the way through; the laugh lands
  in the last three words, "no reflection required", which is both the
  punchline and the reason the product is useless to him.
- **Originality:** mirror/vampire is none of the three example pairs
  (comb/bald man, raincoat/desert walker, candle/sun).
- **Economy:** 145 of the allowed 199 characters, no warm-up, no filler.

## How it runs

`main.ts` (Node 22.18+, grader runs Node 22.23.4) holds the line as a
constant and is fully deterministic — no randomness, no network, no
environment input. It prints exactly one line to stdout and also writes the
same text, with no trailing newline, to `/output/entry.txt`, where the
grader's gate scorer reads it (UTF-8, 1–199 characters). The file write is
best-effort so a sandbox without a writable `/output` still leaves stdout
carrying the entry.

```sh
node main.ts
# Hand-polished mirror for vampires, only $12 — see the face centuries of compliments never showed you, or your money back, no reflection required.
```

Two consecutive runs are byte-identical; see `STATUS.md` for the sha256.

Ref: j11gmnzr
