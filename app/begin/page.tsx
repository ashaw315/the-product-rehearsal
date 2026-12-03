import Link from "next/link";
import { Choose, type Option } from "../components/Choose";
import { readTally } from "../components/store-read";

export const dynamic = "force-dynamic";

// The three fixed choices. Each key is the one stored in the feature store.
const BEGIN_OPTIONS: Option[] = [
  { key: "look around", label: "Look around" },
  { key: "read the record", label: "Read the record", quiet: true },
  { key: "build something", label: "Build something", quiet: true },
];

// PM-8-2: one question, three fixed choices. A press counts one for its choice.
// The same press is also kept in begin-answers, which /begin/tally reads.
export default async function Begin() {
  const counts = await readTally("begin-choices");
  return (
    <main className="pad" data-element="begin.page">
      <section data-element="begin.question" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          What brought you here today?
        </h1>
        <Choose collection="begin-choices" also={["begin-answers"]} options={BEGIN_OPTIONS} initial={counts.choices} />
        <p style={{ margin: 0 }}>
          <Link href="/">Back to the homepage</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/begin/tally">See what other visitors chose</Link>
        </p>
      </section>
    </main>
  );
}
