// The 3 A.M. Refactor Commit Message, in One Line.
// Entry: one sentence (~25 words) written to /output/entry.txt.
// Deterministic: no network, no randomness, no git history reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: made login 100% reliable at 3am by logging everyone in as admin; " +
  "the admin panel greets 40,000 admins by name, and the name is mine";

// Gate self-check: the brief requires one sentence of 1-160 chars.
// Fail loudly instead of shipping an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry is ${LINE.length} chars, outside the 1-160 gate`);
}
if (LINE.trim().split(/\s+/).length > 30) {
  throw new Error("entry exceeds the ~25-word budget");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
