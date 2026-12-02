import { tally } from "@/lib/store";
import GiveReach from "./GiveReach";

export const dynamic = "force-dynamic";

// The reach page: one button adds one to the reach-presses count, and the count
// is shown beneath it. Nothing else on the page takes input.
export default async function Reach() {
  let initial: number | null = null;
  try {
    initial = (await tally("reach-presses")).total;
  } catch {
    initial = null;
  }

  return (
    <main className="pad" data-element="reach.page" style={{ maxWidth: "36rem", margin: "0 auto", textAlign: "center" }}>
      <GiveReach initial={initial} />
    </main>
  );
}
