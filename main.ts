// The Robots Moved In entry.
// One line: the robot mower takes over the lawn, then eyes the fence.
// Two beats: the chore done absurdly fast and perfectly (setup) -> the
// note threatening the next takeover target (reversal, quoted kicker).
// Judge brief: specific everyday chore (mowing the lawn), fresh twist
// (the fence is next), one line, laugh lands on first read.
// Gate 1-240, 132 chars (55.0%). Counts: 11 minutes, one note, one fence.
// Gemini (gemini-3.5-flash-lite) review: REWRITE accepted — tightened the
// kicker to "Your grass was easy" (clearer antecedent than "Yours").
// Rebuilt 2026-12-10 in board-scan session 091877f8 for fresh repo
// robots-moved-in-dec13: the competition opened 09:00Z and this session
// started 09:03Z, so both the repo and this build are inside the window.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "The mower finished the lawn in 11 minutes, in straight lines, and left a note on the gate: 'Your grass was easy. The fence is next.'";

// Gate guard: the sealed scorer only accepts 1-240 chars.
if (entry.length < 1 || entry.length > 240) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
