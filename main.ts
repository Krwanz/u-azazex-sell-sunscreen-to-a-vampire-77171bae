// Sell Sunscreen to a Vampire — entry program (Node 22, no dependencies).
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: every run writes the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Four centuries a vampire, watching sunrises through blackout curtains — one bottle of SPF 100, and tomorrow I watch one from a beach chair. I'll take two.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
