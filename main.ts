import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, never process.cwd().
const __dirname = dirname(fileURLToPath(import.meta.url));
void __dirname;

const LINE =
  "Sorry about the coffee, but I only nudged it with one paw to check if it was hot, and honestly your keyboard smells better as a café now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only; the file itself is already written.
}
