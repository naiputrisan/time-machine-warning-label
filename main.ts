import { mkdirSync, writeFileSync } from "node:fs";

// One-line warning label for a time machine, 120 characters max,
// written as a straight-faced safety notice. The hazard is meeting
// your own duplicate self; the punchline lands in the last clause.
const LABEL =
  "WARNING: If you meet yourself, do not panic. Only one of you is allowed back, and neither of you gets to choose.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exactly one line, no trailing newline, so the entry is 113 chars.
writeFileSync(`${outDir}/entry.txt`, LABEL, "utf8");
