import { tally, type Tally } from "@/lib/store";

// Server-only: a store read that never fails the page. With no database the
// tally is empty, so pages still render and build.
export async function readTally(name: string): Promise<Tally> {
  try {
    return await tally(name);
  } catch {
    return { total: 0, choices: {} };
  }
}
