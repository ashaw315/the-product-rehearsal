// The three fixed answers to the one question on /begin. The feature store's
// choice collections list the same three, in the same order.
export const BEGIN_CHOICES = ["look around", "read the record", "build something"] as const;

export type BeginChoice = (typeof BEGIN_CHOICES)[number];
