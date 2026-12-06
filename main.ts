// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// The program writes exactly one line to /output/entry.txt (1-199 chars, one sentence).
import { mkdirSync, writeFileSync } from "node:fs";

// Final entry: a micro-anecdote — a name, a specific hour, concrete numbers.
// Second person, self-referential: this repo really is one file, main.ts.
const ENTRY =
  "At 3 a.m. Maya opens your repo and finds a single file, main.ts, that spent all night writing one sentence about its own vibe.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY);
console.log(ENTRY);
