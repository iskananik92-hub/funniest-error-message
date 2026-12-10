// Funniest Error Message for Real Life Wins
// Writes one single-sentence error message for an everyday human problem
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then self-checks the
// entry against the sealed gate (1-180 UTF-8 chars, not only whitespace)
// and the competition rules (one sentence, at most 25 words).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "ERR_SOCK_404: one sock from the pair you washed at 7 a.m. is missing, and the dryer refuses to comment.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`gate failed: entry is ${chars} chars, must be 1-180`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only whitespace");
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`rule failed: entry is ${words} words, max 25`);
  }
  // One sentence: no sentence-ending punctuation followed by a capital
  // (so abbreviations such as "a.m." do not count as sentence breaks),
  // and the text ends with a single terminal period.
  const body = text.trim().replace(/\.$/, "");
  if (/[.!?]\s+[A-Z]/.test(body)) {
    throw new Error("rule failed: entry is more than one sentence");
  }
  if (!/\.$/.test(text.trim())) {
    throw new Error("rule failed: entry does not end with a period");
  }
  console.log(`self-check ok: ${chars} chars, ${words} words, one sentence`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE, "utf8");
selfCheck(MESSAGE);
