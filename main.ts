// One-Sentence Moon Restaurant Review — entry program.
//
// Writes a single-sentence review of the Moon as a restaurant, as if the
// diner had just eaten there, to /output/entry.txt, after enforcing the
// competition gate (UTF-8 text, 1-240 characters, exactly one sentence).
//
// The line: a dry critic's verdict (two stars, both for the Earthrise
// view), concrete Moon-only detail (soup escaping the spoon in low
// gravity, a tasting menu of dust in seven costumes), and one fresh comic
// idea as the punchline — the bill, priced by weight on a world where
// nothing weighs what it should, is still the heaviest thing about dinner.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Two stars, both for the Earthrise view: the soup floated off my spoon, the tasting menu was dust in seven costumes, and the bill — priced by weight on a world where nothing weighs what it should — was still the heaviest thing about dinner.";

// The gate: 1-240 characters, not only whitespace, exactly one sentence.
// A sentence ends with a single terminal period; no other sentence-ending
// punctuation (".", "!", "?") may appear anywhere else in the text.
// The text is a fixed constant, so both runs are byte-identical by design.
function gate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`gate failed: length ${text.length} outside 1-240`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    throw new Error(
      `gate failed: expected exactly one sentence, found ${terminators} terminator(s)`,
    );
  }
}

gate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Deterministic self-check: what was written must read back byte-identical.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("self-check failed: entry.txt does not match ENTRY");
}
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
