// Funniest Error Message for Real Life Wins
// Writes one single-sentence error message to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "ERR_KEY_NOT_FOUND: Keys found in the pocket you checked 6 times, moments after the locksmith quoted $180.";

// Gate self-checks, mirroring the sealed scorer and the task spec.
// Count Unicode code points, not UTF-16 code units, so the character
// count matches the 1-180 character gate for any text.
const charCount = [...message].length;
if (message.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (charCount < 1 || charCount > 180) {
  throw new Error(`entry must be 1-180 characters, got ${charCount}`);
}
if (/[\r\n]/.test(message)) {
  throw new Error("entry must be a single line");
}

// A realistic, deadpan error code up front, e.g. ERR_KEY_NOT_FOUND:
if (!/^ERR_[A-Z0-9_]+: /.test(message)) {
  throw new Error("entry must start with an ERR_...: error code");
}

// At most 25 words.
const words = message.trim().split(/\s+/);
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}

// Single sentence: exactly one sentence-ending punctuation mark, at the end.
const sentenceEnders = message.match(/[.!?]/g) ?? [];
if (sentenceEnders.length !== 1 || !/[.!?]$/.test(message)) {
  throw new Error("entry must be a single sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message, "utf8");

console.log(`wrote entry.txt (${charCount} characters, ${words.length} words)`);
