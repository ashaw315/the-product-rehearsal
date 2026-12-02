// Compares two restatements word by word. Words are compared without regard to
// case or punctuation, and each changed word is listed once, in the order it
// first appears. Nothing is stored: the comparison is computed on each render.

export function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function unique(words: string[]): string[] {
  return [...new Set(words)];
}

// The words added in `to` and the words removed from `from`.
export function wordChanges(from: string, to: string): { added: string[]; removed: string[] } {
  const before = new Set(wordsOf(from));
  const after = new Set(wordsOf(to));
  return {
    added: unique(wordsOf(to).filter((w) => !before.has(w))),
    removed: unique(wordsOf(from).filter((w) => !after.has(w))),
  };
}
