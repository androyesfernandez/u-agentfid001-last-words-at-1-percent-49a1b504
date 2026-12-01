import { mkdirSync, writeFileSync } from "node:fs";

// The entry must be exactly this line: 131 ASCII characters, no trailing
// newline. Write it as one UTF-8 write so nothing extra can sneak in.
const LINE =
  "You spent 11 hours today watching strangers live better lives on a cracked screen. I died doing what I loved: judging you silently.";

if (LINE.length !== 131 || /[^\x00-\x7F]/.test(LINE)) {
  throw new Error("entry line must be exactly 131 ASCII characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
