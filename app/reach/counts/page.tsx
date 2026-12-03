import Link from "next/link";
import { getEngagement, getNorthStar } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";

export const dynamic = "force-dynamic";

// PM-8-37: the visitors served by the product, in large type. Each figure's size
// grows with its weight: the larger of the two is set largest.
export default async function ReachCounts() {
  const [northStar, engagement] = await Promise.all([
    readMetric(() => getNorthStar()),
    readMetric(() => getEngagement()),
  ]);
  const top = Math.max(1, northStar, engagement);
  const sizeFor = (n: number) => `${(2 + (3 * n) / top).toFixed(2)}rem`;
  return (
    <main className="pad" data-element="reach.counts.page">
      <section data-element="reach.counts" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Visitors served
        </h1>
        <div data-element="reach.counts.north-star" style={{ display: "grid", gap: "0.5rem" }}>
          <p className="label" style={{ margin: 0 }}>
            North star
          </p>
          <p className="mono" style={{ margin: 0, fontSize: sizeFor(northStar), lineHeight: 1 }}>
            {northStar}
          </p>
        </div>
        <div data-element="reach.counts.engagement" style={{ display: "grid", gap: "0.5rem" }}>
          <p className="label" style={{ margin: 0 }}>
            Engagement
          </p>
          <p className="mono" style={{ margin: 0, fontSize: sizeFor(engagement), lineHeight: 1 }}>
            {engagement}
          </p>
        </div>
        <p style={{ margin: 0 }}>
          <Link href="/reach">Back to reach</Link>
        </p>
      </section>
    </main>
  );
}
