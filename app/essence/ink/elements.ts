// The homepage's elements, as the ink and sizes ledger records them. Each row
// names the element, the text it prints, the type size it is set in and the
// weight it uses. Keep this in step with app/page.tsx: an element added there
// gets a row here, and a row is never removed.

// The type sizes the homepage uses, by name, as their CSS values.
export const SIZES = {
  knot: "scaled to the column",
  declarative: "clamp(2.5rem, 8vw, 6.5rem)",
  large: "2.25rem",
  heading: "clamp(1.4rem, 3vw, 2.25rem)",
  body: "1.05rem",
  label: "0.72rem",
} as const;

export type SizeName = keyof typeof SIZES;

// The weights the homepage uses: the era's own, or regular.
export const WEIGHTS = ["era", "regular"] as const;
export type WeightName = (typeof WEIGHTS)[number];

export type HomeElement = { id: string; text: string; size: SizeName; weight: WeightName };

export const HOME_ELEMENTS: HomeElement[] = [
  { id: "home.line", text: "Built for what comes next.", size: "knot", weight: "era" },
  { id: "home.scaffold.update", text: "Foundation, Sprint 0", size: "body", weight: "regular" },
  { id: "home.scaffold.brand.card", text: "The foundation card stays square to the grid, in one solid color, with one line of type and no tilt.", size: "label", weight: "era" },
  { id: "home.scaffold.growth", text: "Growth has made the meaning larger so it can be read at a glance.", size: "large", weight: "regular" },
  { id: "home.scaffold.begin", text: "Begin", size: "label", weight: "regular" },
  { id: "home.plain", text: "Your answer is counted as a number, and nothing you type is kept.", size: "body", weight: "regular" },
  { id: "home.reach", text: "Reach", size: "heading", weight: "era" },
  { id: "home.eras", text: "Where the brand has been", size: "heading", weight: "era" },
];

// The ink of an element: the printed characters it sets, without spaces.
export function inkOf(text: string): number {
  return text.replace(/\s/g, "").length;
}
