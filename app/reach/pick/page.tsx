import Link from "next/link";
import { Choose, type Option } from "../../components/Choose";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// The four reaches a visitor may pick. Each key is kept in reach-picks.
const OPTIONS: Option[] = [
  { key: "more readers", label: "More readers" },
  { key: "more builders", label: "More builders" },
  { key: "more visitors", label: "More visitors" },
  { key: "more trust", label: "More trust" },
];

// PM-8-39: the visitor picks one reach. Each pick adds one count, and the page
// shows the count for every choice. No free text is accepted.
export default async function PickReach() {
  const counts = await readTally("reach-picks");
  return (
    <main className="pad" data-element="reach.pick.page">
      <section data-element="reach.pick" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Pick the reach you want
        </h1>
        <Choose collection="reach-picks" options={OPTIONS} initial={counts.choices} after="/reach/pick/thanks" />
        <p style={{ margin: 0 }}>
          <Link href="/reach/choose">Back to the choice</Link>
        </p>
      </section>
    </main>
  );
}
