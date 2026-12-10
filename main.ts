// One-line joke entry for the "Robots Moved In" contest.
//
// The runtime provides an output directory through the
// MAKEFUN_OUTPUT_DIR variable and falls back to /output when it
// is absent. This script writes the joke to entry.txt in that
// directory with no trailing newline, so the file holds exactly
// the one line the contest asks for.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The mower finished the lawn in 11 minutes, in straight lines, and left a note on the gate: 'Your grass was easy. The fence is next.'";

// The contest requires a single line between 1 and 240 characters.
// Refuse to write anything that would break that rule instead of
// silently producing an invalid entry.
if (entry.length < 1 || entry.length > 240) {
  throw new Error(
    `Entry must be 1-240 characters, got ${entry.length}.`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
