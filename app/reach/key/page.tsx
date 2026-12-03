import { getEngagement, getNorthStar } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";

export const dynamic = "force-dynamic";

// PM-8-44: how to read the record. Heat is engagement and size is reach, each
// shown beside its live value.
export default async function ReachKey() {
  const [engagement, northStar] = await Promise.all([
    readMetric(() => getEngagement()),
    readMetric(() => getNorthStar()),
  ]);
  return (
    <main className="pad" data-element="reach.key.page">
      <section data-element="reach.key" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          How to read the record
        </h1>
        <p style={{ margin: 0 }}>Heat is engagement and size is reach.</p>
        <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "1rem 2rem", margin: 0 }}>
          <dt data-element="reach.key.heat">Heat</dt>
          <dd className="mono" style={{ margin: 0 }} data-element="reach.key.heat-value">
            {engagement}
          </dd>
          <dt data-element="reach.key.size">Size</dt>
          <dd className="mono" style={{ margin: 0 }} data-element="reach.key.size-value">
            {northStar}
          </dd>
        </dl>
      </section>
    </main>
  );
}
