// One Word for Monday — entry: "Liftoff"
//
// A single word to replace Monday. "Liftoff" reads as a name, is easy to say
// and remember after hearing it once, feels brisk rather than gloomy (the
// week launches), and slides into ordinary sentences wherever Monday would
// go: "See you Liftoff", "Liftoff morning", "back to work on Liftoff".
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Liftoff";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 20 characters,
// not only white space, and the brief requires a single word with no spaces.
if (!/^[^\s]{1,20}$/.test(WORD)) {
  throw new Error(`Entry word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);
