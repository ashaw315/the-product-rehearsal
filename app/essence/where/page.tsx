import Link from "next/link";
import { getFeatureCount, getSprintCount } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";
import { buttonStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// PM-8-28: where the visitor is. Two plain facts, the sprints and the features,
// read from the metrics, and one choice: to pick what they came for.
export default async function WhereYouAre() {
  const [sprints, features] = await Promise.all([
    readMetric(() => getSprintCount()),
    readMetric(() => getFeatureCount()),
  ]);
  return (
    <main className="pad" data-element="essence.where.page">
      <section data-element="essence.where" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Where you are
        </h1>
        <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "1rem 2rem", margin: 0 }}>
          <dt className="label">Sprints completed</dt>
          <dd className="mono" style={{ margin: 0, fontSize: "2rem" }}>
            {sprints}
          </dd>
          <dt className="label">Features shipped</dt>
          <dd className="mono" style={{ margin: 0, fontSize: "2rem" }}>
            {features}
          </dd>
        </dl>
        <p style={{ margin: 0 }}>
          <Link href="/essence/where/pick" data-action="main" style={buttonStyle}>
            Pick what you came for
          </Link>
        </p>
      </section>
    </main>
  );
}
