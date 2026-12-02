// The three Brand restatements, oldest first. Each statement is ten words long
// and begins with its era's name.
export type BrandEra = { name: string; statement: string };

export const BRAND_ERAS: BrandEra[] = [
  { name: "Atlas Keel", statement: "Atlas Keel stated one product plainly, for every single team." },
  { name: "Harbor Lantern", statement: "Harbor Lantern considered one product more carefully for each team." },
  { name: "Ember Compass", statement: "Ember Compass built one product for every team to use." },
];

// The day-one question's two choices, as the store declares them.
export const DAY_ONE_CHOICES = ["yes", "no"] as const;
