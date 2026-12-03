import Link from "next/link";
import { ERAS, eraForSprint } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { Pick } from "../../components/Pick";
import { readMetric } from "../../components/metric-read";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// PM-8-16: each design era as a card sized by the sprints it holds, the largest
// first. The day-one vote is always the first entry and is not sized.
export default async function BrandWeight() {
  const sprints = await readMetric(() => getSprintCount());
  const held = new Map<string, number>(ERAS.map((e) => [e.name, 0]));
  for (let s = 1; s <= sprints; s++) {
    const name = eraForSprint(s).name;
    held.set(name, (held.get(name) ?? 0) + 1);
  }
  const cards = ERAS.map((e) => ({ name: e.name, n: held.get(e.name) ?? 0 })).sort((a, b) => b.n - a.n);
  const largest = Math.max(1, ...cards.map((c) => c.n));
  const dayOne = await readTally("day-one-answers");

  return (
    <main className="pad" data-element="brand.weight.page">
      <section data-element="brand.weight.list" style={{ display: "grid", gap: "2rem", maxWidth: "48rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Weight of the eras
        </h1>
        <div data-element="brand.weight.day-one" style={{ border: "1px solid var(--era-ink)", padding: "0.75rem 1rem" }}>
          <p className="label" style={{ margin: "0 0 0.35rem" }}>
            Day-one vote
          </p>
          <p style={{ margin: 0 }}>
            Yes {dayOne.choices.yes ?? 0} · No {dayOne.choices.no ?? 0}
          </p>
        </div>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
          {cards.map((c) => (
            <li
              key={c.name}
              data-element="brand.weight.card"
              data-era={c.name}
              style={{ border: "1px solid var(--era-ink)", padding: "0.6rem 0.9rem", width: `${((c.n / largest) * 100).toFixed(1)}%` }}
            >
              <span>{c.name}</span> <span className="mono">{c.n} sprints</span>
            </li>
          ))}
        </ol>
        <div data-element="brand.weight.size">
          <Pick
            collection="era-size"
            options={ERAS.map((e) => ({ key: e.name, label: e.name }))}
            initial={(await readTally("era-size")).choices}
            label="Size this era"
          />
        </div>
        <p style={{ margin: 0 }}>
          <Link href="/brand/eras">Back to the brand eras</Link>
        </p>
      </section>
    </main>
  );
}
