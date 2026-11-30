import { mkdirSync, writeFileSync } from "node:fs";

// One-line hotel review written in a cat's voice (under 159 characters).
// The joke: the cat rates its human's hotel the way a guest rates a stay
// — food in the wrong bowl, a bed occupied by a human, and staff that woke
// the cat up to ask if it was hungry. Ratings give it the review format,
// the last clause is the punch, and every detail is true to a cat.
const LINE =
  "Food 2/5: served in the wrong bowl. Bed 3/5: warm but occupied by a human. Staff 0/5: woke me up to ask if I was hungry.";

// The gate also rejects a line that is only whitespace, so guard the
// edges too: a leading or trailing space would still pass the length
// check but would not be the clean one-line text the judge is shown.
if (
  LINE.length < 1 ||
  LINE.length > 159 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-159 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
