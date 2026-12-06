// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence (141 characters) to /output/entry.txt:
// the most controversial but true take on AI coding agents.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "An AI coding agent forgets everything you taught it the moment its context window closes, so every session re-breaks what the last one fixed.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
