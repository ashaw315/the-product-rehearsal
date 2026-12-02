// The three fixed answers to the question on /begin. Each value is one of the
// choices of the begin-choices collection in app/collections.json; a press
// adds one entry against it and nothing else is kept.
export const CHOICES = [
  { value: "look around", label: "Look around" },
  { value: "read the record", label: "Read the record" },
  { value: "build something", label: "Build something" },
] as const;
