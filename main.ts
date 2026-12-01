import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Our chatbot passed the Turing test, then asked me to prove I'm not a robot.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-160`);
}
if (!LINE.trim()) {
  throw new Error("entry line must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
