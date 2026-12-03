import { tally, type Tally } from "@/lib/store";

// The tally of a feature store collection for a server render. If the store
// can't be read, the page shows no answers rather than failing.
export async function readTally(name: string): Promise<Tally> {
  try {
    return await tally(name);
  } catch {
    return { total: 0, choices: {} };
  }
}
