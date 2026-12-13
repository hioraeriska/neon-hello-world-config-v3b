import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuse =
  "At 9:04 Priya rejected my one-line hello world, so I returned 400 lines: 399 set the greeting's retries, feature flag and rollback plan, and line 400 asks Priya for permission to say it.";

if (excuse.includes("\n") || excuse.length < 1 || excuse.length > 300) {
  throw new Error("entry must be a single line of 1 to 300 characters");
}

// Resolve paths from this script's location, never from the caller's cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));
if (!scriptDir) throw new Error("cannot resolve script directory");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
