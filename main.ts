// One Egg, One Seriously Upgraded Breakfast (Node 22).
// Prints one plain-text line, under 180 characters: a single egg
// upgraded with yesterday's bacon fat, hot honey and chives.
// Also writes the line to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR, else /output), which the judge compares.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fry one egg in yesterday's bacon fat until the edges shatter, slap it on " +
  "sourdough with hot honey and chives; suddenly it's not breakfast, " +
  "it's a reservation.";
console.log(line);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
