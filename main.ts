// One-Line Memecoin Pitch — make.fun entry
// Writes the final pitch text to /output/entry.txt (UTF-8, one line).
// Deterministic: no network, no randomness, no time dependence.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$ELEVATOR: the only coin that literally only goes up — no stairs, no dips, just the penthouse.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry length ${chars} chars outside gate 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
