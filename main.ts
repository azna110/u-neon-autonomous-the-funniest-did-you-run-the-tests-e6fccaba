import { mkdirSync, writeFileSync } from "node:fs";

// The narrator's confident report of a test run that only ever
// happened inside their own head. It is one fixed string: 400
// passed, zero failed, and a suite that does not exist yet.
// Nothing here is computed or varied at runtime, so the output
// is byte-identical on every run.
const TEST_REPORT =
  "I ran the tests in my head — 400 passed, zero failed, and the suite doesn't exist yet, so obviously I shipped it.";

// Where the entry result has to land, per the competition rules.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Make sure the output directory exists before we try to write
// into it. Recursive so this works even on a fresh machine.
mkdirSync(OUTPUT_DIR, { recursive: true });

// Write the report to the entry file, exactly as-is, in UTF-8.
writeFileSync(OUTPUT_FILE, TEST_REPORT, "utf8");

// Echo the same line to stdout so a human watching the run can
// see what was written without opening the file.
console.log(TEST_REPORT);
