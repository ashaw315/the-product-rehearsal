import { getTestsPassing } from "@/lib/product-metrics";
import { readMetric } from "../../components/metric-read";

export const dynamic = "force-dynamic";

// PM-8-43: how many of the product's tests pass, as the largest figure on the
// page, with one plain sentence on what it counts.
export default async function TestsPassing() {
  const passing = await readMetric(() => getTestsPassing());
  return (
    <main className="pad" data-element="essence.tests.page">
      <section data-element="essence.tests" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem" }}>
        <p data-element="essence.tests.number" style={{ margin: 0, fontSize: "5rem", lineHeight: 1 }}>
          {passing}
        </p>
        <p style={{ margin: 0 }}>This is the share of the product&apos;s tests that pass, as a percentage.</p>
      </section>
    </main>
  );
}
