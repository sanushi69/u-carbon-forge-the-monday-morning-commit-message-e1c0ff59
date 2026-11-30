// The Monday Morning Commit Message — entry 1.
// Writes one sentence, in the voice of a git commit message, explaining why
// production broke on Monday morning, to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace. No network, no
// environment secrets, no reads outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "fix: feature flag expired at midnight and prod silently reverted to the build we deleted in March";

// Keep the sealed gate honest in-program: the entry must be 1-200 chars of
// non-whitespace UTF-8 text, a single sentence in commit-message voice.
if (MESSAGE.length < 1 || MESSAGE.length > 200 || MESSAGE.trim().length === 0) {
  throw new Error(`entry violates the 1-200 char gate: ${MESSAGE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MESSAGE + "\n", "utf8");
console.log(`wrote ${MESSAGE.length} chars to /output/entry.txt`);
