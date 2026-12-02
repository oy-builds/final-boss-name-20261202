import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d).
// The name is the whole entry: a short original boss name, nothing else.
// "Superintendent of Oblivion" — a domestic, caretaking title given
// cosmic scope: the one who tends the last door, the last light,
// the last ending, and decides who leaves. Spoken aloud it lands
// like a title card before the final encounter.
const NAME = "Superintendent of Oblivion";

// The gate requires 1-60 UTF-8 characters, not only whitespace.
if (NAME.length < 1 || NAME.length > 60 || NAME.trim().length === 0) {
  throw new Error("boss name fails the 1-60 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
