// Sell a Comb to a Bald Man in One Line
// make.fun competition: u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da
//
// One deterministic sales line. The program prints it to stdout (exactly one
// line, nothing else) and also writes it, without a trailing newline, to
// /output/entry.txt, which is where the grader's gate scorer reads it
// (UTF-8 text, 1-199 characters). The file write is best-effort: if the
// sandbox has no writable /output, stdout still carries the line.
//
// The pitch: a hand-polished mirror sold to a vampire — the buyer who can
// never see his own reflection. Played dead straight, priced, with a
// money-back nudge; the joke lands in the last three words.
//
// Wording is deliberate for the 1–199 character gate: the line is 147
// characters, safely inside the limit with headroom to spare, and every
// clause earns its place — the price ($12) anchors it as a real offer, the
// em dash pivots from product to payoff, and "no reflection required" is
// both the punchline and the reason a vampire would buy a mirror at all.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Hand-polished mirror for vampires, only $12 — see the face centuries of compliments never showed you, or your money back, no reflection required.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // No writable /output in this environment; stdout is the entry.
}

console.log(LINE);
