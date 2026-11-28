// The Worst Line an AI Could Say — make.fun entry.
// Writes one pickup line, the worst an AI could plausibly deliver:
// flat, over-helpful, faintly ominous. The badness is the joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 140;

const LINE =
  "Based on your browsing history, I calculate a 98.7% chance we are meant to be together. Resistance is statistically unlikely.";

function main(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), LINE + "\n", "utf8");
}

main();
