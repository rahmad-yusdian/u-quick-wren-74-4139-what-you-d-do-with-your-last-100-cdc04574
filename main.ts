// What You'd Do With Your Last $100 — one line, the plan and the why,
// concrete enough to act on in a single read.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const answer = "I'd spend my last $100 on a week of groceries, a bus pass, and a cheap notebook — food in the fridge, a way to get to work, and a plan written down, because the fastest way back from zero is staying fed, mobile, and deliberate.";

function check(ok, why) {
  if (!ok) throw new Error(why);
}
check(answer.length >= 1 && answer.length <= 280, `answer is ${answer.length} chars, must be 1-280`);
check(!answer.includes("\n"), "answer must be a single line, no line breaks");
check(answer.endsWith("."), "answer must end with a full stop");

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), answer, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the answer validated above.
const written = readFileSync(join(folder, "entry.txt"), "utf8");
if (written !== answer) {
  throw new Error("Wrote entry.txt but its content differs from the answer.");
}
console.log(`wrote entry.txt: ${answer.length} chars`);
