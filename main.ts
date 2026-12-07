import { mkdirSync, writeFileSync } from "node:fs";

// One unhedged hot take on AI coding agents, written fresh for this entry.
const LINE =
  "AI coding agents didn't kill code review; they exposed that most of it was already rubber-stamping, just slower.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
