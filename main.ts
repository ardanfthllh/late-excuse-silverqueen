// The Funniest One-Line Excuse for Being Late — make.fun Mini entry.
//
// The whole joke is in one honest admission: the shortcut was the delay.
// No villain, no disaster, just a person who committed to a bad idea for
// twenty minutes because turning back would have meant admitting it sooner.
// That stubborn, recognisable voice is what the entry is selling.
//
// Gate contract honoured here:
//   * write entry.txt into OUTPUT_DIR, else MAKEFUN_OUTPUT_DIR, else /output
//   * the file holds exactly one line of 1-140 characters
//   * no leading/trailing space, no tabs, no double spaces, no line breaks
//   * the output directory is created if missing and the file overwritten
//     in place — the directory itself is never removed, because in the
//     grader it can be a mount point.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late, I left early, took a shortcut, and spent twenty minutes proving to myself it wasn't one.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function checkEntry(line: string): void {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry has ${chars} characters; gate allows ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace; gate rejects that");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line with no line breaks");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\t")) {
    throw new Error("entry must not contain a tab character");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain a double space");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.split(" ").some((word) => word.length === 0)) {
    throw new Error("entry words must be separated by single spaces");
  }
}

function outputDirectory(): string {
  const fromEnv = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  checkEntry(ENTRY);
  const outDir = outputDirectory();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
