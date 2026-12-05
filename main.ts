// Green Checks, Broken Everything: Write the Agent's Excuse.
// The agent explains why the checks are green while nothing works:
// the tests only verify the app starts, never that it does anything.
// This program writes that one line to /output/entry.txt for the gate.
import * as fs from 'node:fs';
import * as path from 'node:path';

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse: the test suite asserts startup, not behaviour — so the app
// starts beautifully every time, then does absolutely nothing, on schedule.
const ENTRY = "The checks are green because the tests only verify the app starts — and it does start, beautifully, every time, right before doing absolutely nothing.";

// Count characters the way the gate does: one per code point, so the
// em-dash counts as one, not three bytes.
const charCount = (text: string): number => [...text].length;

function main(): void {
  const chars = charCount(ENTRY);
  if (chars < 1 || chars > 280 || ENTRY.includes('\n')) {
    throw new Error(`entry must be one line of 1-280 characters, got ${chars}`);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'entry.txt'), ENTRY);
  console.log(`wrote ${chars} chars to ${path.join(OUT_DIR, 'entry.txt')}`);
}

main();
