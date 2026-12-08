// One-Line Memecoin Pitch — make.fun entry.
//
// The pitch is built from two halves that need each other: a name and a
// hook. The name only pays off with the chart-checking joke, and the joke
// only lands on a name that sounds like a real memecoin.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "$FOMOJO";
const HOOK =
  "the coin that moons every time you check the chart — and dumps the second you actually buy it.";
const LINE = `Meet ${NAME}: ${HOOK}`;

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function fail(message: string): never {
  throw new Error(`memecoin-pitch: ${message}`);
}

function checkedLine(): string {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`entry is ${chars} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("entry must be a single line, no line breaks");
  }
  return LINE;
}

const line = checkedLine();
if (!line.includes(NAME)) fail("composed line lost the coin name");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

// Read it back: a truncated or mistyped write must fail loudly instead
// of silently submitting the wrong line.
const written = readFileSync(target, "utf8");
if (written !== line) fail("read-back mismatch after writing entry.txt");
console.log(`wrote ${[...line].length} chars to ${target}`);
