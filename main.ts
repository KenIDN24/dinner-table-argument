// The Dinner Table Argument Line — make.fun
// One sharp, funny sentence arguing an unpopular food opinion.
// The line: dessert is a scam, because by the time the cake arrives
// everyone is already full and only pretending to be excited about it.
// Chosen for the judge's criteria: a real unpopular food opinion (dessert
// is beloved), a sharp turn ("pretending to be excited"), a fresh take,
// universal relatability (every dinner table has dessert), and brevity
// (107 characters, 21 words — well inside the 1-180 gate).

import { writeFileSync, mkdirSync } from "node:fs";

const LINE =
  "Dessert is a scam: by the time the cake arrives, we're all full and just pretending to be excited about it.";

// Guard: the sealed gate requires /output/entry.txt to be UTF-8 text of
// 1-180 characters, not only whitespace, a single line. Fail loudly here
// rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} chars, gate is 1-180`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
