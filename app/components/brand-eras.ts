// The three Brand restatements, oldest first. Each statement is ten words long
// and begins with its era's name. Plain data, shared by the eras page and its
// comparison.
export type Restatement = { name: string; statement: string };

export const RESTATEMENTS: Restatement[] = [
  { name: "Atlas Keel", statement: "Atlas Keel: the first brand, plain and square, for everyone." },
  { name: "Harbor Lantern", statement: "Harbor Lantern: the second brand, warm and steady, for visitors." },
  { name: "Ember Compass", statement: "Ember Compass: the third brand, bold and direct, for readers." },
];

// The words of a statement, in lower case, without punctuation.
export function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

// The words that the second statement adds and the words it removes, compared
// without regard to case or punctuation. Each list keeps first-appearance order.
export function wordChanges(before: string, after: string): { added: string[]; removed: string[] } {
  const inBefore = new Set(words(before));
  const inAfter = new Set(words(after));
  const added = [...new Set(words(after))].filter((w) => !inBefore.has(w));
  const removed = [...new Set(words(before))].filter((w) => !inAfter.has(w));
  return { added, removed };
}
