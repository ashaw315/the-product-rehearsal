import Link from "next/link";
import CountPress from "@/app/components/CountPress";
import { readTally } from "@/app/components/read-tally";

export const dynamic = "force-dynamic";

// The reach page. A visitor gives reach with one press; each press adds one to
// the reach-presses count, and the page shows the total so far.
export default async function Reach() {
  const tally = await readTally("reach-presses");

  return (
    <main className="pad" data-element="reach.page" style={{ padding: "4rem 1rem", minHeight: "70vh" }}>
      <div style={{ display: "flex", gap: "3rem", alignItems: "flex-start", flexWrap: "wrap" }}>
        <section
          data-element="reach.panel"
          style={{ flex: "0 1 22rem", background: "var(--era-second)", borderRadius: "8px", padding: "2rem" }}
        >
          <CountPress
            element="reach.press"
            collection="reach-presses"
            label="Give reach"
            initial={tally.total}
            caption="This count is the total reach given so far"
            buttonStyle={{ margin: "0 0 0.5rem" }}
          />
        </section>
      </div>
      <p data-element="reach.choose-link" style={{ margin: "2rem 0 0" }}>
        <Link href="/reach/choose">Choose one</Link>
      </p>
      <p data-element="reach.sizes-link" style={{ margin: "1rem 0 0" }}>
        <Link href="/reach/sizes">Page sizes</Link>
      </p>
    </main>
  );
}
