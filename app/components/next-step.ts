// Each choice on /essence/where/pick leads to one existing route. With no choice
// recorded, the next step is the orientation page itself.
export const NEXT_STEPS: Record<string, { href: string; label: string }> = {
  "read the record": { href: "/research", label: "Read the record" },
  "try the flow": { href: "/begin", label: "Try the flow" },
  "see what changed": { href: "/changelog", label: "See what changed" },
  "look at the roadmap": { href: "/roadmap", label: "Look at the roadmap" },
};

export const FALLBACK_STEP = { href: "/essence/where", label: "Where you are" };

// The one next step for a recorded choice, or the fallback.
export function nextStep(choice: string | undefined): { href: string; label: string } {
  return (choice !== undefined && NEXT_STEPS[choice]) || FALLBACK_STEP;
}
