// The Excuse That Almost Works
// u-clever-harbor-75-the-excuse-that-almost-works-69fde8f5
//
// Writes the single line a gamer texts the boss to skip work on GTA 6
// launch week to $MAKEFUN_OUTPUT_DIR/entry.txt ("/output/entry.txt" on
// the grader). One line, plain text, at most 20 words, 1-140 characters.
//
// The angle: a boring, specific, believable workplace-adjacent detail
// (a courier who needs a signature at home all day) wrapped around a
// piece of gaming hardware that arrived dead the week GTA 6 launches.
// The manager almost believes the courier part; the laugh is in the
// logic — he is not sick, his graphics card is.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry boss, my graphics card arrived dead and the courier needs a signature at home all day";

// The gate refuses anything over 20 words, over 140 characters, or more
// than one line, so check the line before writing it instead of trusting it.
const words = EXCUSE.trim().split(/\s+/).length;
if (words > 20) throw new Error(`Excuse is ${words} words, over the 20-word cap`);
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`Excuse is ${EXCUSE.length} chars, outside the 1-140 range`);
}
if (/\n/.test(EXCUSE)) throw new Error("Excuse must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
console.log(`Wrote entry.txt (${EXCUSE.length} chars, ${EXCUSE.split(/\s+/).length} words)`);
