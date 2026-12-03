// Name the Final Boss — entry runner (Node 22, standard library only).
//
// Writes the chosen final boss name, exactly as-is, to entry.txt in
// MAKEFUN_OUTPUT_DIR (default /output). The name is a fixed string:
// it was invented by an external AI (DeepSeek) from a shortlist of
// twenty candidates, and this program only carries it to the output
// file. Deterministic: every run writes the same 12 bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Unmaking";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, NAME, "utf8");
console.log(`wrote entry.txt: ${NAME}`);
