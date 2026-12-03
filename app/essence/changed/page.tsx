import Link from "next/link";
import { getSprintCount } from "@/lib/product-metrics";
import { CHANGED_LINES } from "../../components/changed-lines";
import { readMetric } from "../../components/metric-read";

export const dynamic = "force-dynamic";

// PM-8-32: the most recent sprint's changes, as at most five plain lines, placed
// where the visitor can find them from the changelog.
export default async function WhatChanged() {
  const sprint = await readMetric(() => getSprintCount());
  return (
    <main className="pad" data-element="essence.changed.page">
      <section data-element="essence.changed" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Sprint {sprint}: what changed
        </h1>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.9rem" }}>
          {CHANGED_LINES.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
        <p style={{ margin: 0 }}>
          <Link href="/changelog">Back to the changelog</Link>
        </p>
      </section>
    </main>
  );
}
