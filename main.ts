// AI Coworker One-Liner Sprint entry.
// Writes one funny line about working with an AI coworker to entry.txt
// in the grader's output directory. Deterministic, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a coworker brilliant at the hard part, helpless at the trivial.
const setup = "My AI coworker can summarize a 300-page report in seconds,";
const punchline = "but still needs me to tell it what year it is.";
const line = `${setup} ${punchline}`;

// The grader runs this file from cwd /, so never resolve paths relatively:
// the output directory comes from the environment the harness sets.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");

console.log(line);
