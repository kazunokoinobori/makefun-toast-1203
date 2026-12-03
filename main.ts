// The Midnight Toast Recipe Contest — one slice, three pantry staples,
// eaten standing up at midnight. The program writes the single-line
// recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR) and nothing else:
// the recipe text is a fixed string, so every run is byte-identical.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One slice of sourdough; butter, honey, chilli — three pantry staples.
// Toast, spread, drizzle, then eat standing at midnight: no plate, no chair.
const recipe =
  "One slice sourdough, butter, honey, chilli: toast, spread, drizzle, eat standing at midnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, recipe + "\n", "utf8");
chmodSync(target, 0o644);
