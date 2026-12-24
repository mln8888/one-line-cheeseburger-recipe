import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const recipe = "Crown: 3g mustard, 8g ketchup, 5g diced onion, 2 pickles. Heel: toasted bun; sear 45g salted beef 50s/side, melt 19g American cheese on top; close, wrap 45s.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe + "\n");
console.log(recipe);
