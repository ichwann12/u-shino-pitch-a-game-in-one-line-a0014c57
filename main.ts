// ECHO CHAMBER — Pitch a Game in One Line
// SPDX-License-Identifier: MIT
//
// Reads the one-line game pitch from entry.txt (sitting next to this
// script) and writes it verbatim to <output>/entry.txt, where the
// sealed scorer expects it. Output directory preference:
//   MAKEFUN_OUTPUT_DIR (grader-provided) > MAKEFUN_BOT_DIR > /output
// The grader bot path is read-only, so MAKEFUN_OUTPUT_DIR must win.
// The entry text is resolved relative to this script, never relative
// to the process working directory, which the grader does not promise.

import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

const line = readFileSync(entryPath, "utf8").replace(/\r?\n$/, "");

// Gate: the sealed scorer requires UTF-8 text of 1-140 characters,
// a single line, and not only whitespace. Fail loudly instead of
// writing an entry the judge would discard.
const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} chars, must be 1-140`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
