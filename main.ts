// The 3-Ingredient Home Recipe That Tastes Expensive — the hand-in
// program for the make.fun bounty of the same name.
// https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f
//
// The bounty asks for ONE line, 1 to 160 characters: a 3-ingredient home
// recipe that tastes expensive, naming the three ingredients and the one
// small trick that elevates it. This program writes exactly that one line
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line itself: cacio e pepe — the Roman classic that is literally
// three ingredients. The trick is the emulsion: the pasta's own starchy
// cooking water melts the pecorino into silk, so no cream is ever needed.
// "No cream" is the tell that this is the real thing, and "straight from
// Rome" is the fine-dining promise: a $30 plate from three pantry staples.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The three ingredients, exactly as the bounty asks: three ordinary
// pantry staples anyone can buy.
const PASTA = "Spaghetti";
const CHEESE = "pecorino";
const PEPPER = "cracked black pepper";

// The one small trick that elevates it: the pasta's own starchy water
// emulsifies the cheese into silk — no cream, ever.
const TRICK =
  "toss the pasta in its starchy water until the cheese melts into silk";

// The entry, built by one small function so the wording stays in exactly
// one place: one line, 1-160 characters, no trailing newline in the file.
// 157 characters (159 bytes — the em-dash is one character, three bytes).
function buildRecipeLine(): string {
  return (
    `${PASTA}, ${CHEESE}, ${PEPPER}: ${TRICK} — cacio e pepe, no cream, ` +
    "straight from Rome."
  );
}

const RECIPE_LINE = buildRecipeLine();

// The gate the house scorer enforces: UTF-8 text of 1 to 160 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const text = RECIPE_LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
