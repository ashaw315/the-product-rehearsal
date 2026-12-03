import Link from "next/link";
import { Pick } from "../../../components/Pick";
import { readTally } from "../../../components/store-read";

export const dynamic = "force-dynamic";

// The homepage heading at three plain sizes, each labelled with its step.
const STEPS = [
  { key: "size 1", label: "Step 1", size: "1.4rem" },
  { key: "size 2", label: "Step 2", size: "2.25rem" },
  { key: "size 3", label: "Step 3", size: "3.25rem" },
];

// PM-8-35: the visitor picks the smallest size of the heading they can read
// comfortably. Each choice is kept in essence-size.
export default async function SmallestHeading() {
  const counts = await readTally("essence-size");
  return (
    <main className="pad" data-element="essence.sizes.pick.page">
      <section data-element="essence.sizes.pick" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Which size can you read comfortably?
        </h1>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.75rem" }}>
          {STEPS.map((s) => (
            <li key={s.key} data-step={s.key}>
              <p className="label" style={{ margin: "0 0 0.4rem" }}>
                {s.label}
              </p>
              <p style={{ margin: 0, fontSize: s.size, lineHeight: 1.1 }}>Built for what comes next.</p>
            </li>
          ))}
        </ol>
        <Pick
          collection="essence-size"
          options={STEPS.map((s) => ({ key: s.key, label: s.label }))}
          initial={counts.choices}
          label="Choose"
        />
        <p style={{ margin: 0 }}>
          <Link href="/essence/sizes/steps">Check the size steps</Link>
        </p>
      </section>
    </main>
  );
}
