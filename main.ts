// One Line, One Laugh — make.fun entry.
// Writes exactly one funny line (<=140 characters) to /output/entry.txt,
// with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I bought a standing desk to be healthier — now I just sit on a taller chair.";

// The gate allows 1–140 characters; count code points, not UTF-16 units,
// so the em dash in the line counts as one character.
const MAX_CHARS = 140;
const chars = [...LINE].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and verify byte-for-byte before reporting success.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote /output/entry.txt (${chars} characters, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
