import type { getAllMetrics } from "@/lib/product-metrics";

// The ink ledger's rows. lib/ does not expose a per-element ink value, so each
// homepage element is given one of the product's metrics, and its ink is that
// metric's share of all the metrics. The mapping and the type sizes below are
// this app's own choices; nothing here is written back to lib/.

export type Metrics = Awaited<ReturnType<typeof getAllMetrics>>;
export type MetricKey = keyof Metrics;

export const HOMEPAGE_ELEMENTS: {
  id: string;
  label: string;
  metric: MetricKey;
  size: string;
  weight: string;
}[] = [
  { id: "home.line", label: "The line", metric: "northStar", size: "hero line", weight: "600" },
  { id: "home.reading", label: "Plain reading", metric: "sprintCount", size: "body prose", weight: "400" },
  { id: "home.scaffold.update", label: "Foundation update", metric: "featureCount", size: "body prose", weight: "400" },
  { id: "home.scaffold.brand.card", label: "Foundation card", metric: "velocity", size: "label", weight: "era weight" },
  { id: "home.scaffold.growth", label: "Growth card", metric: "engagement", size: "2.25rem", weight: "400" },
  { id: "home.reach", label: "Reach section", metric: "testsPassing", size: "3.5rem figures", weight: "400" },
  { id: "home.brand-eras", label: "Brand eras section", metric: "sprintCount", size: "label and prose", weight: "400" },
];

export type LedgerRow = (typeof HOMEPAGE_ELEMENTS)[number] & { ink: number; inkText: string };

// The ink of each homepage element, from the metrics. ink is a share from 0 to 1.
export function ledgerRows(metrics: Metrics): LedgerRow[] {
  const total = Object.values(metrics).reduce((sum, v) => sum + v, 0) || 1;
  return HOMEPAGE_ELEMENTS.map((e) => {
    const ink = metrics[e.metric] / total;
    return { ...e, ink, inkText: `${(ink * 100).toFixed(1)}%` };
  });
}

// A slug for a homepage element id, for data-element names: home.line -> home-line.
export function slug(id: string): string {
  return id.replace(/\./g, "-");
}
