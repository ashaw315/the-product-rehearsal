import { eraForSprint } from "@/design";
import { getSprintCount, getVelocity } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";
import { rowStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// PM-8-41: the sprints the product has shipped, in release order, oldest first.
// The metrics library gives velocity as an average over the last four sprints,
// so that single figure is shown beside the history rather than one per sprint.
export default async function SprintHistory() {
  const [sprints, velocity] = await Promise.all([
    readMetric(() => getSprintCount()),
    readMetric(() => getVelocity()),
  ]);
  const rows = Array.from({ length: sprints }, (_, i) => ({ number: i + 1, era: eraForSprint(i + 1).name }));

  return (
    <main className="pad" data-element="essence.sprints.page">
      <section data-element="essence.sprints" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Sprints shipped
        </h1>
        <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "0.5rem 2rem", margin: 0 }}>
          <dt className="label">Sprints</dt>
          <dd className="mono" style={{ margin: 0 }} data-element="essence.sprints.count">
            {sprints}
          </dd>
          <dt className="label">Velocity, last four sprints</dt>
          <dd className="mono" style={{ margin: 0 }} data-element="essence.sprints.velocity">
            {velocity}
          </dd>
        </dl>
        <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {rows.map((r) => (
            <li key={r.number} data-sprint={r.number} style={{ ...rowStyle, borderBottom: "none", padding: "0.5rem 0" }}>
              <span>Sprint {r.number}</span>
              <span className="label">{r.era}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
