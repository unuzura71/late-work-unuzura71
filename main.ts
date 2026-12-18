import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for being late to work: the alarm negotiation
// was lost, and then the cat took over security.
const excuse =
  "Sorry I'm late — my alarm and I had a negotiation, I lost, then my cat sat on my keys like a bouncer who'd seen my attendance record.";

// Keep the artifact a true one-liner inside the 160 character cap
// (the gate itself allows 1-500, but the brief asks for at most 160).
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 160 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-160 chars, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
