// The three fixed answers to the one question on /begin. The values are the
// choices the feature store declares in app/collections.json, so a press can
// only ever add a count for one of them. Plain data, shared by the server page
// and the browser code.
export const BEGIN_CHOICES = [
  { value: "look around", label: "Look around", element: "begin.choice.look-around" },
  { value: "read the record", label: "Read the record", element: "begin.choice.read-the-record" },
  { value: "build something", label: "Build something", element: "begin.choice.build-something" },
] as const;
