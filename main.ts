// The Funniest 2030 Prediction in One Line.
// Wholesome, plausible, headline-shaped: the future arrives, and it is
// extremely polite. Self-driving cars are believable by 2030; four of
// them stuck in a courtesy deadlock is the gentle sting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "In 2030, self-driving cars will be so polite that four of them will wait at one junction forever, each waving the other three through.";

if (entry.length > 160 || entry.includes("\n")) {
  throw new Error(`entry must be one line of at most 160 chars, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry); // also echo it, so a bare run shows the line
