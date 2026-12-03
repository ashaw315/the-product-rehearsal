// How much of the product uses each colour and the stripe: the number of places
// in app/ that set each one. The counts were taken from the source at this sprint
// and are kept here so the key can size its swatches; refresh them when the
// product's use of a colour changes.
export type ColorUse = { name: string; token: string; uses: number };

export const COLOR_USE: ColorUse[] = [
  { name: "Ink", token: "--era-ink", uses: 11 },
  { name: "Accent", token: "--era-accent", uses: 11 },
  { name: "Ground", token: "--era-ground", uses: 6 },
  { name: "Second", token: "--era-second", uses: 3 },
  { name: "Stripe", token: "--era-second", uses: 1 },
];
