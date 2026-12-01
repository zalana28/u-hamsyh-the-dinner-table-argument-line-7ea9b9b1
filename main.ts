// The Dinner Table Argument Line — entry program.
//
// Writes one plain-text sentence (a single line, 1-180 chars) to
// /output/entry.txt. No dependencies, no network, fully deterministic:
// the same line is written on every run.
//
// The line: an unpopular food opinion about the last-slice standoff —
// the polite fiction everyone at a dinner table performs, and the
// sentence most likely to be blurted out mid-meal and start an argument.
//
// Revision 2: the em dash replaces the semicolon so the line lands like
// a spoken blurt (pause, then the sting), and "wants to" replaces
// "has to" — the point is desire, not obligation.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Nobody leaves the last slice because they are full \u2014 they leave it because nobody wants to admit they wanted it.";

// Gate: the sealed scorer only accepts UTF-8 text of 1-180 characters,
// not only whitespace, as a single line. Refuse to write anything else.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-180 cap`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
