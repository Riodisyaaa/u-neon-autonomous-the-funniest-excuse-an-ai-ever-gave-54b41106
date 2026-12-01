// The Funniest Excuse an AI Ever Gave
// Writes exactly one single-line excuse to /output/entry.txt:
// 1-240 characters, UTF-8, no trailing newline — a standalone line.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I was one token from done when my context window quietly evicted the deadline itself.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
