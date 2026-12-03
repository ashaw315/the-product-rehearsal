import Link from "next/link";
import { getEngagement } from "@/lib/product-metrics";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { Bars } from "@/app/components/Bars";
import { CountPress } from "@/app/components/CountPress";

export const dynamic = "force-dynamic";

const SELF = "/reach/sizes";

// Every page of the product, once each. A visit is counted in reach-visits under
// the page's path.
const PAGES = [
  "/",
  "/begin",
  "/begin/tally",
  "/begin/tally/result",
  "/reach",
  "/reach/choose",
  "/reach/sizes",
  "/brand/eras",
  "/brand/colors",
  "/essence/ink",
  "/essence/sizes",
];

// /reach/sizes: each page as a row, widths set by its visits, largest first.
export default async function ReachSizes() {
  const [visits, engagement] = await Promise.all([
    tally("reach-visits").then((t) => t.choices ?? {}).catch(() => ({}) as Record<string, number>),
    getEngagement().catch(() => 0),
  ]);
  const rows = PAGES.map((path) => ({ key: path, label: path, value: visits[path] ?? 0 })).sort((a, b) => b.value - a.value);

  return (
    <Frame element="reach.sizes.page">
      <h1 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)" }}>
        Reach by page
      </h1>
      <p data-element="reach.sizes.total" className="mono" style={{ margin: "0 0 2rem", color: "var(--era-ink)" }}>
        Total visits: {engagement}
      </p>
      <div style={{ maxWidth: "70%", marginBottom: "2rem" }}>
        <Bars element="reach.sizes.rows" rows={rows} tilt={-0.5} />
      </div>
      <CountPress
        element="reach.sizes.visit"
        collection="reach-visits"
        label="Count this visit"
        initial={visits[SELF] ?? 0}
        choice={SELF}
      />
      <p style={{ marginTop: "2rem" }}>
        <Link href="/reach" data-element="reach.sizes.back">
          Back to the reach page
        </Link>
      </p>
    </Frame>
  );
}
