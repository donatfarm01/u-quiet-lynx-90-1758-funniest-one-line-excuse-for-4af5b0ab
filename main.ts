import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — the barista shouted 'Derek' for twenty minutes before I realised that was supposed to be me.";

// The gate wants exactly one line of 1-200 UTF-8 characters, not blank.
const chars = [...LINE].length;
if (LINE.trim().length === 0 || chars < 1 || chars > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
