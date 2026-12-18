// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// The fridge has watched four door openings, a long stare at the cheese,
// and a handful of shredded cheese eaten straight from the bag. The human
// whispers for secrecy; the fridge, which literally has a camera, files
// its report to the family group chat instead. That betrayal is the joke.
// One sentence, written to /output/entry.txt (or $ENTRY_OUT locally).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Fourth 2 AM visit: he stared at the cheese, ate shredded cheese from the bag, whispered 'we never speak of this,' and I, a fridge with a camera, am speaking of this.";

const MAX_CHARS = 180;
const REQUIRED = ["2 AM", "cheese", "fridge"];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (!text.trim()) throw new Error("entry must not be blank");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word.toLowerCase())) {
      throw new Error(`entry must mention "${word}"`);
    }
  }
}

function checkMargin(text: string, cap: number): number {
  const margin = cap - text.length;
  if (margin < 0) throw new Error(`entry exceeds cap by ${-margin} chars`);
  return margin;
}

validate(ENTRY);
console.log(`Margin under the ${MAX_CHARS}-char gate: ${checkMargin(ENTRY, MAX_CHARS)} chars`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${out}`);
console.log(ENTRY);
