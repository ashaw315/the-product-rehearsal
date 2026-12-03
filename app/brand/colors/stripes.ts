// The four stripes of the key check. Values match colors-stripe-check in
// app/collections.json. The backgrounds use the era's own colour variables.
export const STRIPE_SAMPLES = [
  {
    value: "stripe-1",
    background: "repeating-linear-gradient(-45deg, var(--era-ground) 0 10px, var(--era-second) 10px 20px)",
  },
  { value: "stripe-2", background: "var(--era-accent)" },
  { value: "stripe-3", background: "var(--era-ink)" },
  {
    value: "stripe-4",
    background: "repeating-linear-gradient(90deg, var(--era-ground) 0 10px, var(--era-second) 10px 20px)",
  },
];

export const STRIPE_CHOICES = [
  { value: "stripe-1", label: "Stripe 1: diagonal bands, replaced" },
  { value: "stripe-2", label: "Stripe 2: solid accent" },
  { value: "stripe-3", label: "Stripe 3: solid ink" },
  { value: "stripe-4", label: "Stripe 4: vertical bands" },
];
