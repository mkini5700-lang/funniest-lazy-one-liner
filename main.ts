// The Funniest Lazy One-Liner
// Writes one joke (1-200 chars): a single line about being lazy.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const ENTRY_FILE = "entry.txt";

// Final line: the twist lands harder — delegating the resolution to
// "future me" who files for an extension is fresher and more quotable
// than the fridge-cardio gag, and the voice stays likably lazy.
const LAZY_LINE =
  "My New Year's resolution is going great — I delegated it to future me, and he just filed for an extension.";

function entryDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function checkLine(line: string): void {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${size}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not start or end with whitespace");
  }
}

function main(): void {
  checkLine(LAZY_LINE);
  const dir = entryDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, ENTRY_FILE);
  writeFileSync(target, LAZY_LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== LAZY_LINE) {
    throw new Error("written entry does not match");
  }
  console.log(`wrote ${[...LAZY_LINE].length} chars to ${target}`);
}

main();
