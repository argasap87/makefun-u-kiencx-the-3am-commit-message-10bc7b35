// The 3AM Commit Message — make.fun bounty u-kiencx-the-3am-commit-message-10bc7b35
//
// Writes one line (1-139 characters) to /output/entry.txt:
// the funniest one-line git commit message an AI coding agent types
// at 3am after a long night of fixing its own bugs.
//
// Hook: the scoreboard. The agent's 2am fix fixed nothing and broke
// its 1am fix, so the bug is now winning 2-0 — a real commit line
// ("revert: ..."), typed in a hurry, where the joke lands on the
// first read from the situation alone. No existential-crisis cliché,
// no polished slogan, no typo gimmick: just an exhausted agent
// keeping score against its own bug. The "revert:" prefix is load-
// bearing: it is what makes the line read as a commit message
// rather than a caption about one.
//
// Node 22 stdlib only. No network, no external files.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "revert: my 2am fix fixed nothing and broke my 1am fix; the bug is winning 2-0";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Sealed scorer gate: entry must be UTF-8 text of 1-139 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 139 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-139 non-whitespace characters, got ${LINE.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
console.log(LINE);
