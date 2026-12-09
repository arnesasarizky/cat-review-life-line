// Your Cat's One-Line Review of Your Life Choices
// Writes the cat's one-line review to <MAKEFUN_OUTPUT_DIR|/output>/entry.txt
// and self-checks it: 1-199 chars, exactly one line, no leading/trailing space,
// and the written file matches the entry byte for byte. Deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. My human works till 2 a.m., snacks at 3, killed three plants, and bought a chair I now own. Would knock it off the table again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const chars = [...ENTRY].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry is ${chars} chars, must be 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be exactly one line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.trim() === "") {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written file does not match entry exactly");
}

console.log(`wrote ${outPath} (${chars} chars)`);
