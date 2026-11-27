// Rate My Human: The One-Line Review
// A program/v1 entry: writes the one-line review to the output directory
// the grader mounts (MAKEFUN_OUTPUT_DIR), falling back to /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★★★☆ He sets a 4:00 a.m. alarm, sleeps through it, then at 2:45 a.m. asks me to rate his human. Four stars for ambition. The fifth one is mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate requires 1 to 200 characters of non-whitespace UTF-8 text.
// Refuse to write an invalid entry rather than failing the gate silently.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters; gate needs 1-200`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
