import Link from "next/link";
import { Press } from "../components/Press";
import { readTally } from "../components/store-read";

export const dynamic = "force-dynamic";

// PM-8-5: a visitor gives the product reach with one button. Each press adds
// one to reach-presses, and the page shows the running total.
export default async function Reach() {
  const counts = await readTally("reach-presses");
  return (
    <main className="pad" data-element="reach.page">
      <section data-element="reach.give" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Reach
        </h1>
        <div data-element="reach.give.control" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <Press collection="reach-presses" label="Give reach" initial={counts.total} />
        </div>
        <p style={{ margin: 0 }}>This count is the total reach given so far</p>
        <p style={{ margin: 0 }}>
          <Link href="/reach/choose">Choose one reach</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/reach/sizes">Visits by page</Link>
        </p>
        <section data-element="reach.counts-link" style={{ display: "grid", gap: "0.5rem" }}>
          <p style={{ margin: 0 }}>
            <Link href="/reach/counts">Visitors served, counted</Link>
          </p>
          <p style={{ margin: 0 }}>
            <Link href="/reach/key">How to read the record</Link>
          </p>
        </section>
      </section>
    </main>
  );
}
