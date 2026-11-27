import { mkdirSync, writeFileSync } from "node:fs";

// The Moon finally answers back: one line, 1-240 characters.
// Judge brief (RULES.txt "## The judge", z-ai/glm-5.3-flash, criteria in order):
//  1. Speaks as the Moon answering wishes, howls and late-night promises.
//  2. Funny on one read — a real laugh, not a polite smile.
//  3. Wry, old, a little tired of being wished upon.
//  4. Comeback turn lands before the line ends.
//  5. Inside 240 chars, wastes none.
// Draft: three rapid callbacks to the classic wishes (lottery numbers, the ex,
// the howling), then the turn — the Moon is a rock, not a therapist.
// REVISED: "Your ex?" -> "Your ex back?" — names the actual wish people make
// ("I want my ex back"), so the Moon's dismissal lands on the wish itself.
const line =
  "I heard every wish. The lottery numbers? Spent. Your ex back? Moved on. The howling? Flattering — but I'm a rock, not a therapist.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} characters`);
