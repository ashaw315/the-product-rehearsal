// The Brand restatements, oldest first. Each statement is exactly ten words
// and begins with its era's name. The statements are the record's copy; a new
// era is added to the end of the list, and an existing one is never edited.
export type BrandEra = { name: string; statement: string };

export const BRAND_ERAS: BrandEra[] = [
  { name: "Atlas Keel", statement: "Atlas Keel: one plain line for every visitor to read." },
  { name: "Harbor Lantern", statement: "Harbor Lantern: one warm light that shows the way in." },
  { name: "Ember Compass", statement: "Ember Compass: one bright heading that keeps every choice honest." },
];

// The day-one question, asked on /brand/eras. Each press adds one to the
// matching count in day-one-answers.
export const DAY_ONE_QUESTION = "Is this still the product it was on its first day?";
