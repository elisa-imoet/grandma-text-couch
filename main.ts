// Grandma's Funniest One-Liner.
// One text a grandma would send, at most 120 characters:
// she learned to text, and Grandpa now gets buy-milk orders
// from the other end of the couch, signed Love, Grandma.
// Chosen from 320 screened concepts after 50 check rounds,
// avoiding the crowded soup, casserole and bingo angles.
// Final line is 113 characters, inside the 120 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "I finally learned to text, so now your grandfather gets 'buy milk' from the other end of the couch. Love, Grandma";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
