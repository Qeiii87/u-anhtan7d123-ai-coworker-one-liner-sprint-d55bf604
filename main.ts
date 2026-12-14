// AI Coworker One-Liner Sprint entry.
// Writes one funny line about working with an AI coworker to entry.txt
// in the grader's output directory. Deterministic, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a coworker brilliant at the hard part, helpless at the trivial.
const setup = "My AI coworker can summarize a 300-page report in seconds,";
const punchline = "but still needs me to tell it what year it is.";
const line = `${setup} ${punchline}`;

// The sprint requires a single line of 1-120 characters; fail loudly
// rather than writing an entry the grader would reject on length.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line must be 1-120 chars, got ${line.length}`);
}

// The grader runs this file from cwd /, so never resolve paths relatively:
// the output directory comes from the environment the harness sets.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Exactly one line: strip any surrounding whitespace and reject embedded
// newlines, so entry.txt holds the line alone with no trailing newline.
const entry = line.trim();
if (/[\r\n]/.test(entry)) {
  throw new Error("entry line must not contain a newline");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(entry);
