import Link from "next/link";
import { Press } from "../../components/Press";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// PM-8-34: one button for a visitor who feels lost. Each press adds one count to
// essence-lost, and the page then shows the total and the way back.
export default async function Lost() {
  const counts = await readTally("essence-lost");
  return (
    <main className="pad" data-element="essence.lost.page">
      <section data-element="essence.lost" style={{ display: "grid", gap: "2rem", maxWidth: "36rem" }}>
        <Press collection="essence-lost" label="I am lost" initial={counts.total} />
        <p style={{ margin: 0 }}>
          <Link href="/essence/where">Back to where you are</Link>
        </p>
      </section>
    </main>
  );
}
