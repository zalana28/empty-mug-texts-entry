// A 3 PM text from the empty mug on the desk.
//
// Drafts I weighed:
//  - The mug filing a missing-person report for the coffee.
//    The format joke eats characters the voice needs.
//  - The mug threatening to become a pen holder.
//    Good threat, but it begs for a new job, not a refill.
//  - The mug reporting that the last sips were hopeful air.
//    That is the everyday truth of 3 PM: you lift the mug,
//    tip it further, and get nothing. Naming the standup as
//    when it ran dry gives the neglect a timeline, and the
//    closing crash is shared, so the refill sounds mutual.
//
// Brief: one line, 160 characters or fewer, clearly the mug
// texting its drinker and begging for an afternoon refill.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "hi, it's your mug at 3pm — empty since the standup, and those last three sips were pure hopeful air. refill me before we both crash?";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) throw new Error("entry must be one line");
  if (line !== line.trim()) throw new Error("no surrounding whitespace");
}

function main(): void {
  validate(LINE);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, LINE + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, LINE + "\n", "utf8");
  } catch {
    // Beside-script copy is best-effort only.
  }
  console.log(LINE);
  console.log(`(${LINE.length} characters)`);
}

main();
