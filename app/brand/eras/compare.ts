// The words that changed between two statements, computed from the text. Words
// are compared without regard to case or punctuation, and each word is listed
// once, in the order it first appears.
export function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);
}

function unique(words: string[]): string[] {
  return [...new Set(words)];
}

// added: words in `after` that `before` lacks. removed: words in `before` that
// `after` lacks.
export function wordChanges(before: string, after: string): { added: string[]; removed: string[] } {
  const a = wordsOf(before);
  const b = wordsOf(after);
  const inA = new Set(a);
  const inB = new Set(b);
  return {
    added: unique(b.filter((w) => !inA.has(w))),
    removed: unique(a.filter((w) => !inB.has(w))),
  };
}
