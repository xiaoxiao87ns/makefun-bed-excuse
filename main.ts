import * as fs from "node:fs";
import * as path from "node:path";

// The bed speaks in first person, smug and intimate ("Sweetie,"). Revised
// after comparing seven candidates (docs/candidates.md): the blanket line
// got a twist ("warm enough to count as a personality") and the soft
// "medical treatment" ending was replaced with a reversal — getting up
// would just be showboating.
const ENTRY =
  "Sweetie, the pillow already told your boss you're dead, the blanket is warm enough to count as a personality, and gravity just quit — getting up now would just be showboating.";

function main(): void {
  if (ENTRY.length < 1 || ENTRY.length > 280) {
    throw new Error(`Entry length ${ENTRY.length} is outside 1-280 characters.`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("Entry must not be all whitespace.");
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
