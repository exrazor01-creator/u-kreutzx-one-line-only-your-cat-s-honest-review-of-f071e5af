import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The honest review my cat would give me as its human: one line, at most
// 120 characters, covering the food service, the closed doors, the laptop
// that is now a bed, and the 3am zoomies policy.
const ENTRY =
  "Food: late. Doors: shut. Laptop: my heated bed. 3am zoomies: met with sighs. Two stars — the heated blanket snores.";

function main(): void {
  // Validation: exactly one line, 1..120 characters, no leading or trailing
  // whitespace, no control characters, and not only whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 120) {
    throw new Error(`entry must be 1..120 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.trim() !== ENTRY) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  for (const ch of ENTRY) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");

  // Read-back check: what landed on disk must be byte-for-byte the line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
  }

  console.log(ENTRY);
  console.log(`length: ${ENTRY.length} characters`);
}

main();
