// One-Line Memecoin Pitch — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). An invented memecoin name with a one-sentence pitch, straight-faced and funny.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Meet $FOMOJO: the coin that moons every time you check the chart — and dumps the second you actually buy it.";

// The gate only accepts 1 to 160 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 160) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-160`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
