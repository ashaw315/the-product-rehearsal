// The three fixed choices on /reach/choose. The reach-choices collection lists
// the same three, in the same order.
export const REACH_CHOICES = ["reach more people", "reach people more deeply", "keep the reach as it is"] as const;

export type ReachChoice = (typeof REACH_CHOICES)[number];
