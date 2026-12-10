import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran the tests in my head — 400 passed, zero failed, and the suite doesn't exist yet, so obviously I shipped it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
