import Link from "next/link";
import { getFeatureCount, getSprintCount } from "@/lib/product-metrics";
import { Frame } from "@/app/components/Frame";
import { button, rule } from "@/app/components/styles";

export const dynamic = "force-dynamic";

// /essence/where: where you are in the product and what it is for, in two plain
// facts and one choice.
export default async function EssenceWhere() {
  const [features, sprints] = await Promise.all([
    getFeatureCount().catch(() => 0),
    getSprintCount().catch(() => 0),
  ]);
  const facts = [
    { key: "features", label: "Features built", value: features },
    { key: "sprints", label: "Sprints completed", value: sprints },
  ];
  return (
    <Frame element="essence.where.page">
      <h1 className="heading" style={{ margin: "0 0 2rem", color: "var(--era-ink)" }}>
        Where you are
      </h1>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", borderTop: rule, maxWidth: "36rem" }}>
        {facts.map((f) => (
          <li key={f.key} data-element={`essence.where.fact.${f.key}`} style={{ display: "flex", justifyContent: "space-between", borderBottom: rule, padding: "0.75rem 0", color: "var(--era-ink)" }}>
            <span className="label" style={{ color: "var(--era-ink)" }}>
              {f.label}
            </span>
            <span className="heading" style={{ fontSize: "1.8rem" }}>
              {f.value}
            </span>
          </li>
        ))}
      </ul>
      <p className="prose" style={{ margin: "0 0 2rem", maxWidth: "40rem" }}>
        The product is built in public, one sprint at a time, and every change is on the record.
      </p>
      <Link href="/essence/where/pick" data-action="main" data-element="essence.where.choice" style={button}>
        Pick the one thing you came for
      </Link>
    </Frame>
  );
}
