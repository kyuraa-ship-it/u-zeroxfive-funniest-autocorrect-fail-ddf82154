import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Please find attached the orgasm chart for Q3. Let me know if you have any questions.";

// Gate assert: 1-199 chars, not only whitespace, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-199`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
