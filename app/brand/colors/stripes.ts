import type { CSSProperties } from "react";

// The stripes of the product's record, as a labelled key. Each one is drawn
// only from the era's variables, so it changes with the era.
export type Stripe = {
  key: "hatched" | "solid" | "double" | "heavy";
  name: string;
  meaning: string;
  rhythm: string;
  style: CSSProperties;
};

export const STRIPES: Stripe[] = [
  {
    key: "hatched",
    name: "Hatched",
    meaning: "A superseded record",
    rhythm: "Diagonal bands of 10px, alternating the ground and the second colour.",
    style: {
      background: "repeating-linear-gradient(-45deg, var(--era-ground) 0 10px, var(--era-second) 10px 20px)",
      border: "2px solid var(--era-ink)",
    },
  },
  {
    key: "solid",
    name: "Solid",
    meaning: "An update laid over earlier work",
    rhythm: "One opaque band in the accent colour, with no pattern.",
    style: { background: "var(--era-accent)", border: "2px solid var(--era-ink)" },
  },
  {
    key: "double",
    name: "Double",
    meaning: "The rhythm of the record eras",
    rhythm: "Two 4px rules with a gap between them, in the ink colour.",
    style: { background: "var(--era-ground)", borderTop: "4px double var(--era-ink)", borderBottom: "4px double var(--era-ink)" },
  },
  {
    key: "heavy",
    name: "Heavy",
    meaning: "The full-scale rebrand",
    rhythm: "One heavy rule of 6px in the ink colour.",
    style: { background: "var(--era-ground)", borderTop: "6px solid var(--era-ink)" },
  },
];
