// Weirdest Job Title: Blind Judge Showdown — make.fun bounty
// u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922
// Writes a single job title (1-60 chars) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The entry: a real-sounding job with one hilariously specific twist —
// the cars don't just misbehave, they swear at people, and someone has
// to write the apology letters. Revised: sharper and more pictureable
// than a generic apologizer — you can see the car rolling its window
// down and cursing, and the poor writer drafting the sorry note.
const ENTRY: string = "Apology Writer for Self-Driving Cars That Swear";

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 60) {
    throw new Error(`entry must be 1-60 characters, got ${chars.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${chars.length} chars)`);
}

main();
