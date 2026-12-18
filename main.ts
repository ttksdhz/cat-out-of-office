import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve everything relative to this file, never the process cwd.
const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const { generateEntry } = require(join(here, "generator.js")) as {
  generateEntry: () => string;
};

const line: string = generateEntry();

if (typeof line !== "string" || line.trim().length === 0) {
  throw new Error("generateEntry() must return a non-empty string");
}
if (/[\r\n]/.test(line)) {
  throw new Error("generateEntry() must return a single line");
}
if (line !== line.trim()) {
  throw new Error("generateEntry() must not pad the line with whitespace");
}

// An empty MAKEFUN_OUTPUT_DIR counts as unset, so we never write to "".
const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
