import { mkdirSync, writeFileSync } from "node:fs";

// The phone has watched its owner unlock it all day for one hoped-for text — the only one begging for attention is the phone itself, dying.
const line =
  "You've unlocked me 87 times today waiting for one text back. Spoiler: it's just me again, at 9%, begging you to plug me in.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
