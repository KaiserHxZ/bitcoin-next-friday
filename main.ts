// Bitcoin Next Friday: One Number, One Reason
//
// Writes the single-line entry to entry.txt in the output directory.
// The output directory is $MAKEFUN_OUTPUT_DIR when set (local runs),
// otherwise /output (the make.fun grader).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "BTC closes next Friday at $44,850: December options expiry pins price below max pain while spot ETF outflows keep every bounce sold.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function validateEntry(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.includes("\n")) {
    throw new Error(
      "entry line must not contain a newline (\\n): the entry is exactly one line",
    );
  }
  if (line.includes("\r")) {
    throw new Error(
      "entry line must not contain a carriage return (\\r): the entry is exactly one line",
    );
  }
  if (line !== line.trim()) {
    throw new Error(
      "entry line must not have leading or trailing whitespace",
    );
  }
}

function writeEntry(dir: string, line: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, line + "\n", "utf8");
  return target;
}

function main(): void {
  validateEntry(ENTRY_LINE);
  const target = writeEntry(outputDir(), ENTRY_LINE);
  console.log(
    `wrote ${[...ENTRY_LINE].length}-char entry to ${target}: ${ENTRY_LINE}`,
  );
}

main();
