import { Pick } from "../../../components/Pick";
import { readTally } from "../../../components/store-read";

export const dynamic = "force-dynamic";

// The four things a visitor may have come for. Each key is kept in essence-pick
// and is the value the next step reads.
const OPTIONS = [
  { key: "read the record", label: "Read the record" },
  { key: "try the flow", label: "Try the flow" },
  { key: "see what changed", label: "See what changed" },
  { key: "look at the roadmap", label: "Look at the roadmap" },
];

// PM-8-29: the visitor selects what they came to do. Choose records the
// selection; with nothing selected it does nothing.
export default async function PickWhatYouCameFor() {
  const counts = await readTally("essence-pick");
  return (
    <main className="pad" data-element="essence.where.pick.page">
      <section data-element="essence.where.pick" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          What did you come for?
        </h1>
        <Pick collection="essence-pick" options={OPTIONS} initial={counts.choices} label="Choose" after="/essence/next" />
      </section>
    </main>
  );
}
