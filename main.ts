// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// The program writes exactly one line to /output/entry.txt (1-199 chars, one sentence).
import { mkdirSync, writeFileSync } from "node:fs";

// v1 entry: the whole codebase is one file writing a sentence about itself.
const ENTRY =
  "Your codebase gives off the vibe of a one-file repo where main.ts wrote a single sentence about itself and called it a day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY);
console.log(ENTRY);
