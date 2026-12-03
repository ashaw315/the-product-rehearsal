import Link from "next/link";
import { Pick } from "../../components/Pick";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// The three fixed choices. Each key is the one kept in reach-choose.
const OPTIONS = [
  { key: "the homepage", label: "The homepage" },
  { key: "the record", label: "The record" },
  { key: "the flow", label: "The flow" },
];

// PM-8-13: the visitor picks exactly one choice. Choose adds one count for it.
export default async function ReachChoose() {
  const counts = await readTally("reach-choose");
  return (
    <main className="pad" data-element="reach.choose.page">
      <section data-element="reach.choose" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Pick one
        </h1>
        <Pick collection="reach-choose" options={OPTIONS} initial={counts.choices} />
        <p style={{ margin: 0 }}>
          <Link href="/reach">Back to reach</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/reach/first">Where did your eye go first?</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/reach/pick">Pick the reach you want</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/reach/quiet">Read it in one column</Link>
        </p>
      </section>
    </main>
  );
}
