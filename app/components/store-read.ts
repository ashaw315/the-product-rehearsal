import { tally } from "@/lib/store";

// A collection's counts for a server render. If the store can't be reached the
// page still renders, with zeros, as the homepage does for the sprint count.
export async function readTally(name: string): Promise<{ total: number; choices: Record<string, number> }> {
  try {
    const t = await tally(name);
    return { total: t.total, choices: t.choices ?? {} };
  } catch {
    return { total: 0, choices: {} };
  }
}
