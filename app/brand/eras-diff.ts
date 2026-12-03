// Compares two Brand statements word by word. Words are compared without
// regard to case or punctuation. Nothing is stored; the comparison is computed
// from the statements each time the page renders.

export function words(statement: string): string[] {
  return statement
    .split(/\s+/)
    .map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""))
    .filter((w) => w.length > 0);
}

function unique(list: string[]): string[] {
  return [...new Set(list)];
}

/** The words that the later statement adds and the words it removes, in the order they appear. */
export function wordChanges(earlier: string, later: string): { added: string[]; removed: string[] } {
  const before = words(earlier);
  const after = words(later);
  return {
    added: unique(after.filter((w) => !before.includes(w))),
    removed: unique(before.filter((w) => !after.includes(w))),
  };
}
