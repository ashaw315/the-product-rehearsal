// The sprints an era holds, given how many sprints the record has so far. An
// era holds the sprints in its range that have been completed, so the count
// grows as the record does and never exceeds the era's own length.
export function sprintsHeld(era: { sprints: [number, number] }, sprintCount: number): number {
  const [start, end] = era.sprints;
  return Math.max(0, Math.min(sprintCount, end) - start + 1);
}
