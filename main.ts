// What You'd Do With Your Last $100 — make.fun bounty entry by @rahmad-yusdian.
// Writes one line (at most 280 characters) to /output/entry.txt:
// exactly what the entrant would spend their last $100 on, and why.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ANSWER =
  "I'd spend my last $100 on a week of groceries, a bus pass, and a cheap notebook — food in the fridge, a way to get to work, and a plan written down, because the fastest way back from zero is staying fed, mobile, and deliberate.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only whitespace, on a single line. Fail loudly instead of
// ever writing an invalid entry.
if (ANSWER.length < 1 || ANSWER.length > 280 || ANSWER.trim().length === 0) {
  throw new Error(`Entry is ${ANSWER.length} characters; gate requires 1-280.`);
}
if (ANSWER.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ANSWER, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the answer validated above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ANSWER) {
  throw new Error("Wrote entry.txt but its content differs from ANSWER.");
}
console.log(ANSWER);
