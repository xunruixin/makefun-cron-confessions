// Entry for "Cron Job Confessions: A 140-Character One-Line Excuse"
// (make.fun). Gate: UTF-8 text, 1-140 characters, one line.
// Node 22, standard library only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't run every minute instead of monthly. I missed you 43,200 times and called it checking in.";

function checkGate(line: string): void {
  if (line.length === 0 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters; gate wants 1-140`);
  }
  if (/[\r\n]/.test(line) || line !== line.trim()) {
    throw new Error("entry must be one line with no padding");
  }
  // 43,200 = minutes in a 30-day month: the joke's number must be exact,
  // and it must actually appear in the line the judge reads.
  if (30 * 24 * 60 !== 43200 || !line.includes("43,200")) {
    throw new Error("minute count is wrong or missing from the line");
  }
}

function handIn(line: string): string {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "output"];
  let lastError: unknown;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, line + "\n", "utf8");
      return target;
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error(`could not write entry.txt: ${String(lastError)}`);
}

checkGate(LINE);
console.error(`entry.txt written to ${handIn(LINE)} (${LINE.length} chars)`);
console.log(LINE);
