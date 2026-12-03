// The One Percent Excuse — a laptop's last line at 1% battery.
// Writes exactly one line to <out>/entry.txt, byte-for-byte.
// Usage: node main.ts [outDir] — defaults to /output, the grader's dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in the laptop's own voice: it can see the charger and
// chooses dignity over begging. 68 characters, one line, no trailing
// spaces — the trailing newline is the file's only extra byte.
const LINE =
  "Your charger is six feet away. I respect your decision to let me go.";

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${LINE}\n`, "utf8");
