// Entry for "Your Fridge's Worst Advice" (make.fun one-liner).
// Writes the single chosen line to /output/entry.txt, deterministically.

import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const LINE =
  "That yogurt ballooned on Tuesday — eat it before Friday, or the green stuff starts charging rent.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

if (LINE.length === 0 || LINE.length > 160) {
  throw new Error(`chosen line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.endsWith("\n")) {
  throw new Error("chosen line must not end with a newline");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8", flag: "w" });
chmodSync(OUTPUT_PATH, 0o644);

const back = readFileSync(OUTPUT_PATH, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt content does not match the chosen line");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("entry.txt byte length does not match the chosen line");
}
const mode = statSync(OUTPUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
