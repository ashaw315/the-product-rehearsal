import { Choose } from "../../components/Choose";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// PM-8-24: the homepage's plain reading, in one column, with no block and no
// shadow. The one choice is kept in quiet-choice, which holds two keys.
export default async function QuietReading() {
  const counts = await readTally("quiet-choice");
  return (
    <main className="pad" data-element="reach.quiet.page">
      <section data-element="reach.quiet" style={{ display: "grid", gap: "2rem", maxWidth: "36rem" }}>
        <p style={{ margin: 0 }}>This page is the product&apos;s record, built in public.</p>
        <p style={{ margin: 0 }}>Each sprint adds to it, and nothing on it is removed.</p>
        <p style={{ margin: 0 }}>Press Begin to answer one question and read the record.</p>
        <Choose
          collection="quiet-choice"
          options={[
            { key: "keep reading", label: "Keep reading" },
            { key: "go back", label: "Go back" },
          ]}
          initial={counts.choices}
        />
      </section>
    </main>
  );
}
