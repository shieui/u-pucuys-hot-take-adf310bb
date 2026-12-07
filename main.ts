import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One unhedged hot take on AI coding agents, written fresh for this entry.
const LINE =
  "AI coding agents didn't kill code review; they exposed that most of it was already rubber-stamping, just slower.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters.
const MAX_CHARS = 199;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = `${outDir}/entry.txt`;

if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be empty");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line is ${LINE.length} chars, over the ${MAX_CHARS}-char cap`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Verify: read the file back and compare bytes.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the entry line");
}
