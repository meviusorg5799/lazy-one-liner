// Entry for make.fun bounty u-pad1221-the-funniest-lazy-one-liner-f1153ad7:
// copies the one-liner in entry.txt to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, stdlib only, deterministic.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
