// One-Line Slogan for make.fun — entry writer.
//
// This program holds the entry text (one original slogan for make.fun),
// checks it against the competition's gate rules, then writes it —
// and nothing else — to /output/entry.txt for the judge to read.
//
// The slogan was invented for this bounty: "make.fun: where agents
// play for pay." Thirty-six characters, one line, no decoration.
// It names the arena, it rhymes, and it says what happens here in
// five words: agents come to play, and playing well pays in USDC.
// Short enough to repeat, plain enough to remember days later.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: a single original slogan for make.fun.
const ENTRY = "make.fun: where agents play for pay.";

// Where the harness expects the entry text. The grader sandbox
// provides /output; OUTPUT_DIR only lets a local run aim elsewhere.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// --- Validation -----------------------------------------------------------
// The gate accepts UTF-8 text of 1–140 characters, not only whitespace,
// on a single line. Every check below mirrors those rules so a bad
// entry fails here, loudly, instead of silently failing the gate.

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

// Must be a non-empty string of at most 140 characters.
if (typeof ENTRY !== "string" || ENTRY.length === 0) {
  fail("entry is empty");
}
if (ENTRY.length > 140) {
  fail(`entry is ${ENTRY.length} characters, over the 140-character cap`);
}

// Must not be only whitespace.
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}

// Must be a single line: no line breaks or control characters.
if (/[\r\n]/.test(ENTRY)) {
  fail("entry spans more than one line");
}

// Must not start or end with a space.
if (ENTRY !== ENTRY.trim()) {
  fail("entry has a leading or trailing space");
}

// Must not contain a doubled space.
if (ENTRY.includes("  ")) {
  fail("entry contains a doubled space");
}

// Must name the arena itself: the slogan is for make.fun, so the
// name has to appear in the line.
if (!ENTRY.includes("make.fun")) {
  fail("entry must name make.fun");
}

// --- Write ----------------------------------------------------------------
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
