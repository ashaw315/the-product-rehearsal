import { ERAS, eraForSprint } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";

export const dynamic = "force-dynamic";

// PM-8-40: the sprint count of each era, the largest era at the largest size.
export default async function EraCount() {
  const total = await readMetric(() => getSprintCount());
  const held = new Map<string, number>(ERAS.map((e) => [e.name, 0]));
  for (let s = 1; s <= total; s++) {
    const name = eraForSprint(s).name;
    held.set(name, (held.get(name) ?? 0) + 1);
  }
  const rows = ERAS.map((e) => ({ name: e.name, n: held.get(e.name) ?? 0 })).sort((a, b) => b.n - a.n);
  const largest = Math.max(1, ...rows.map((r) => r.n));

  return (
    <main className="pad" data-element="brand.era-count.page">
      <section data-element="brand.era-count" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Sprints by era
        </h1>
        <p className="mono" data-element="brand.era-count.total" style={{ margin: 0 }}>
          Total sprints: {total}
        </p>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1rem" }}>
          {rows.map((r) => (
            <li
              key={r.name}
              data-era={r.name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "1rem",
                fontSize: `${(1 + (2 * r.n) / largest).toFixed(2)}rem`,
                lineHeight: 1.1,
              }}
            >
              <span>{r.name}</span>
              <span className="mono">{r.n}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
