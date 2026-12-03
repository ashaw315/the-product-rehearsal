// The brand record, oldest first. The three restatements carry their statement;
// each statement is exactly ten words and begins with its era's name.
export type BrandEra = { name: string; statement: string };

export const BRAND_ERAS: BrandEra[] = [
  { name: "Atlas Keel", statement: "Atlas Keel holds the product steady while the record grows." },
  { name: "Harbor Lantern", statement: "Harbor Lantern guides visitors toward the record in plain view." },
  { name: "Ember Compass", statement: "Ember Compass points the brand toward its next sprint warmly." },
];

// Every era on the record, oldest first. The later three have no restatement
// in the record yet, so only their names are kept here.
export const ERA_NAMES: string[] = [
  "Atlas Keel",
  "Harbor Lantern",
  "Ember Compass",
  "Cedar Meridian",
  "Juniper Beacon",
  "Slate Varden",
];

// Each era's recorded day-one answer. The repository keeps no per-era record, so
// these values are placeholders to be confirmed against the record before release.
export const DAY_ONE_RECORD: Record<string, "yes" | "no"> = {
  "Atlas Keel": "yes",
  "Harbor Lantern": "yes",
  "Ember Compass": "yes",
  "Cedar Meridian": "yes",
  "Juniper Beacon": "yes",
  "Slate Varden": "yes",
};

// The words in `to` that are not in `from`, and the words in `from` that are not
// in `to`. Each word is listed once, in the order it first appears. Words are
// compared without regard to case or punctuation.
export function diffWords(from: string, to: string): { added: string[]; removed: string[] } {
  const a = wordsOf(from);
  const b = wordsOf(to);
  const inA = new Set(a);
  const inB = new Set(b);
  const unique = (words: string[]) => [...new Set(words)];
  return {
    added: unique(b.filter((w) => !inA.has(w))),
    removed: unique(a.filter((w) => !inB.has(w))),
  };
}

// The words of a statement, lower-cased, with punctuation removed.
export function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);
}
