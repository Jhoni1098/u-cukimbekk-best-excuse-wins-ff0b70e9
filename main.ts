import { mkdirSync, writeFileSync } from "node:fs";

// Best Excuse Wins — writes one short line: the funniest excuse
// for missing a deadline, in a single sentence. The laptop is the
// villain here: it waits until the last possible minute to betray you.
const entry =
  "I missed the deadline because my laptop picked 11:58 to update, restart, and carry my finished work off to a better place.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
