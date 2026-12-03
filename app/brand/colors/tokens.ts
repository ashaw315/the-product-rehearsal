import { eraForSprint, eraVars } from "@/design";

// The colour tokens in use this sprint: every --era-* variable whose value is a colour.
export function colorTokens(sprint: number): { name: string; value: string }[] {
  const vars = eraVars(eraForSprint(sprint));
  return Object.entries(vars)
    .filter(([, value]) => value.startsWith("#"))
    .map(([name, value]) => ({ name: name.replace(/^--/, ""), value }));
}

// How much of the product uses each colour and the stripe: the uses the
// homepage and the key make of each. The stripe counts as one entry.
const USES: Record<string, number> = {
  "era-ground": 6,
  "era-ink": 5,
  "era-accent": 4,
  "era-second": 3,
  "era-fill": 1,
  "stripe-pattern": 2,
};

/** Each colour and stripe with its use, heaviest first. The stripe is listed with the colours. */
export function colorWeights(tokens: { name: string; value: string }[]): { key: string; label: string; count: number; value: string }[] {
  const rows = tokens.map((t) => ({ key: t.name, label: t.name, count: USES[t.name] ?? 0, value: t.value }));
  rows.push({ key: "stripe-pattern", label: "stripe pattern", count: USES["stripe-pattern"], value: "" });
  return rows.sort((a, b) => b.count - a.count);
}
