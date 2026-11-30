// The Monday Morning Commit Message — entry program.
// Writes exactly one sentence, in the voice of a git commit message,
// to /output/entry.txt. Nothing else is written anywhere.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "fix: the weekly job only runs on Mondays, so it spent six days broken and one morning famous";

// The gate requires 1 to 200 characters of UTF-8 text; fail loudly
// rather than writing an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-200 gate`);
}

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
