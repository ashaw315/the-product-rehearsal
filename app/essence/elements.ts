// The elements of the homepage, as the ledgers on /essence see them. Each has
// a weight (its share of the page's ink, in relative units), a type size and a
// font weight, as set in app/page.tsx. The ledgers derive their figures from
// these values; nothing is written to lib/.
export type HomeElement = {
  id: string;
  label: string;
  /** Relative ink: the element's share of the page. */
  weight: number;
  /** Type size in rem. */
  size: number;
  /** Font weight in use for the element. */
  fontWeight: number;
};

export const HOME_ELEMENTS: HomeElement[] = [
  { id: "home.line", label: "The line", weight: 4, size: 3.5, fontWeight: 600 },
  { id: "home.scaffold.update", label: "Foundation update", weight: 1, size: 1, fontWeight: 400 },
  { id: "home.scaffold.brand", label: "Brand update", weight: 1, size: 1, fontWeight: 400 },
  { id: "home.scaffold.brand.update", label: "Brand card, first", weight: 2, size: 1.5, fontWeight: 400 },
  { id: "home.scaffold.brand.card", label: "Foundation card", weight: 1, size: 1, fontWeight: 400 },
  { id: "home.scaffold.growth", label: "Growth card", weight: 2, size: 2.25, fontWeight: 400 },
  { id: "home.plain", label: "Plain reading", weight: 2, size: 1, fontWeight: 400 },
  { id: "home.reach", label: "Reach section", weight: 3, size: 2.5, fontWeight: 400 },
  { id: "home.brand-eras", label: "Where the brand has been", weight: 2, size: 1.5, fontWeight: 400 },
];

const TOTAL = HOME_ELEMENTS.reduce((sum, e) => sum + e.weight, 0);

/** An element's ink value: its share of the page, to three places. */
export function inkValue(e: HomeElement): number {
  return Math.round((e.weight / TOTAL) * 1000) / 1000;
}

/** The type sizes and font weights in use, each with the number of elements that use it. */
export function typeUsage(): { sizes: { value: number; count: number }[]; weights: { value: number; count: number }[] } {
  const tally = (pick: (e: HomeElement) => number) => {
    const counts = new Map<number, number>();
    for (const e of HOME_ELEMENTS) counts.set(pick(e), (counts.get(pick(e)) ?? 0) + 1);
    return [...counts.entries()].map(([value, count]) => ({ value, count })).sort((a, b) => a.value - b.value);
  };
  return { sizes: tally((e) => e.size), weights: tally((e) => e.fontWeight) };
}
