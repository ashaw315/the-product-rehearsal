// The Brand restatements, oldest first. Each statement is exactly ten words and
// begins with its era's name. The record of the brand's first eras; it is read
// by the eras pages and never written by a feature.
export const RESTATEMENTS = [
  { name: "Atlas Keel", statement: "Atlas Keel: one product, stated plainly, built to carry forward." },
  { name: "Harbor Lantern", statement: "Harbor Lantern: one product that lights the way for teams." },
  { name: "Ember Compass", statement: "Ember Compass: one product that points every team toward tomorrow." },
];

// The words of a text, lower-cased, without punctuation.
export function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}
