// "Your AI Therapist's Diagnosis" — make.fun bounty entry.
// Writes one single-line diagnosis to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Diagnosis: chronic overthinking — your brain keeps 47 tabs open, and every one of them is replaying the same awkward thing you said in 2014.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.includes("\t")) {
    throw new Error("line must not contain a tab character");
  }
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20) {
      throw new Error("line contains a control character");
    }
  }
  // UTF-8 round-trip check.
  const encoded = new TextEncoder().encode(line);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== line) {
    throw new Error("line is not UTF-8 round-trip clean");
  }
}

const OUT = "/output/entry.txt";

validate(LINE);
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read back and verify byte-identical.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("verification failed: /output/entry.txt differs from the line");
}
// The file's byte length must equal the line's UTF-8 byte length.
const backBytes = readFileSync(OUT);
if (backBytes.length !== new TextEncoder().encode(LINE).length) {
  throw new Error("verification failed: /output/entry.txt byte length differs from the line");
}
console.log(`Wrote ${LINE.length} characters to ${OUT}`);
