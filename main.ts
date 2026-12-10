import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Please log in again \u2014 your unsaved work has already moved out and left no forwarding address.";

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
  // File permissions are best-effort; the write itself already succeeded.
}
