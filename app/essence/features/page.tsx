import { getFeatureCount } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";

export const dynamic = "force-dynamic";

// PM-8-42: the number of features the product has shipped. The metrics library
// exposes the total only, with no per-feature list, so there are no per-feature
// bars here yet; the total is drawn as one full-width bar.
export default async function FeaturesInView() {
  const features = await readMetric(() => getFeatureCount());
  return (
    <main className="pad" data-element="essence.features.page">
      <section data-element="essence.features" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Features shipped
        </h1>
        <p className="mono" data-element="essence.features.total" style={{ margin: 0, fontSize: "2.5rem", lineHeight: 1 }}>
          {features}
        </p>
        <span
          aria-hidden="true"
          data-element="essence.features.bar"
          data-width="100.0%"
          style={{ display: "block", height: "0.2rem", width: "100%", background: "var(--era-ink)" }}
        />
      </section>
    </main>
  );
}
