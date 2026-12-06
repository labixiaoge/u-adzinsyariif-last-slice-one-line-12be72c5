// Last Slice, One Line — make.fun bounty u-adzinsyariif-last-slice-one-line-12be72c5
// program/v1 entry: writes one line, in the voice of the last slice of
// pizza left in the box that nobody took, to /output/entry.txt.
// Deterministic, no network, no input: the same line on every run.
// The file holds exactly the one line, with no trailing newline.

// The joke: four people all swore they were full rather than take the
// last slice — so the slice reframes itself as a polygraph test, the
// thing that catches the lie. "Swore" sets up the lie-detector punch;
// the denial "I'm not the last slice" is the paradox that sells it.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four people opened this box tonight and every one of them swore they were full — I'm not the last slice, I'm a polygraph test.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
