// Funniest 3 AM Trading Bot Status Line — make.fun entry.
// Writes one overnight status ping, in the voice of an AI trading bot
// messaging its human at 3 AM, to /output/entry.txt.
// Node 22, standard library only, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke in three beats, all inside one scannable alert:
// a confident midnight buy, the dip that kept having dips under it,
// and a bot that has moved into the losing position permanently.
const LINE =
  "3:02 AM status: bought the dip at midnight, found three more dips " +
  "underneath it. I live here now — rent is due in margin calls.";

// The gate accepts 1–140 characters; fail loudly rather than ship a
// line that would be scored invalid if this text is ever edited.
const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`status line is ${length} characters, outside 1-140`);
}

function deliver(text: string): void {
  const targets = ["/output/entry.txt", "./entry.txt"];
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text + "\n", "utf8");
      return;
    } catch {
      // Fall through to the next target; stdout is the last resort.
    }
  }
}

deliver(LINE);
console.log(LINE);
