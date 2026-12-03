// The one next step for each choice on /essence/where/pick, and the step shown
// when no choice has been made. Each step is an existing route.
export const NEXT_STEPS: Record<string, { href: string; label: string }> = {
  "read the record": { href: "/research", label: "Read the research" },
  "try the flow": { href: "/begin", label: "Try the flow" },
  "see what changed": { href: "/changelog", label: "See what changed" },
  "look at the roadmap": { href: "/roadmap", label: "Look at the roadmap" },
};

export const FALLBACK_STEP = { href: "/essence/where", label: "Where you are" };

// The step for a choice, or the fallback when the choice is absent or unknown.
export function nextStep(choice: string | undefined): { href: string; label: string } {
  return choice && Object.hasOwn(NEXT_STEPS, choice) ? NEXT_STEPS[choice] : FALLBACK_STEP;
}
