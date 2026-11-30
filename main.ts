import { mkdirSync, writeFileSync } from "node:fs";

// One line, three beats: scene (three alarms) -> escalation (the cat sits
// on all three, spending the count) -> punch (the boss's verdict on the
// human: he is now "the snooze button" at work).
const LINE =
  "I set three alarms, my cat sat on all three, and my boss now calls me the snooze button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
