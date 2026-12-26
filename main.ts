import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny sentence, written deterministically to entry.txt and stdout.
const text =
  "My houseplant died because it heard “see you in two weeks” as a dramatic final goodbye and adopted a cactus lifestyle without being a cactus.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
