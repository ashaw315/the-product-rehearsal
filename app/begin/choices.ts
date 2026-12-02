// The three fixed answers to the one question on /begin. Each key is a choice
// in the feature store's begin-choices and begin-answers collections; each
// label is what the visitor reads. Kept apart from the client component so the
// server pages can read it too.
export const BEGIN_CHOICES = [
  { key: "look around", label: "Look around" },
  { key: "read the record", label: "Read the record" },
  { key: "build something", label: "Build something" },
] as const;
