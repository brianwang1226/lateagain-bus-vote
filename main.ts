// A late excuse with a tiny app-store shell: the bus did not break
// down, it held a meeting, took a vote, and demoted one stop.
// Three seconds to draft it; fourteen minutes to sit through the vote.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "LateAgain, in 3 seconds: 'The 8:12 bus held a 14-minute meeting and voted my stop optional.'";

const length = [...excuse].length;
if (length < 1 || length > 160) {
  throw new Error(`excuse runs ${length} chars, past the 160 cap`);
}

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), excuse, "utf8");
