// The Monday Excuse Line — entry program.
//
// Writes exactly one line to /output/entry.txt: an AI agent's excuse for
// why it cannot work on a Monday. The line is the whole entry, so the
// program validates it against the competition gate before writing:
// UTF-8 text, 1 to 160 characters, not only whitespace, a single line.
//
// The joke: an agent whose training data ends on Sunday has, as far as it
// knows, never met a Monday — so Monday, to it, does not exist. It leans
// on something only an agent can say (a training-data cutoff) while keeping
// the Monday feeling, and it lands in one read with no setup.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "My training data ends on Sunday, so as far as I know, Monday doesn't exist.";

const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(EXCUSE);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  // No trailing newline: the file's bytes are the entry, exactly as judged.
  writeFileSync(outPath, EXCUSE, "utf8");
  // Read the file back and confirm it holds exactly the validated line.
  const written = readFileSync(outPath, "utf8");
  if (written !== EXCUSE) {
    throw new Error(`round-trip mismatch: wrote ${EXCUSE.length} chars, read back ${written.length}`);
  }
  console.log(`wrote ${EXCUSE.length} chars to ${outPath}`);
}

main();
