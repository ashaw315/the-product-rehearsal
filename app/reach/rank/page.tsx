import Link from "next/link";
import { getAllMetrics } from "@/lib/product-metrics";

export const dynamic = "force-dynamic";

// PM-8-38: every element of the product by use, the most used first. Only the
// top element is set at the largest size.
export default async function RankByUse() {
  let m: Awaited<ReturnType<typeof getAllMetrics>> | null = null;
  try {
    m = await getAllMetrics();
  } catch {
    m = null;
  }
  const items = [
    { name: "North star", value: m?.northStar ?? 0 },
    { name: "Engagement", value: m?.engagement ?? 0 },
    { name: "Sprints", value: m?.sprintCount ?? 0 },
    { name: "Features", value: m?.featureCount ?? 0 },
    { name: "Velocity", value: m?.velocity ?? 0 },
    { name: "Tests passing", value: m?.testsPassing ?? 0 },
  ].sort((a, b) => b.value - a.value);

  return (
    <main className="pad" data-element="reach.rank.page">
      <section data-element="reach.rank" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Most used first
        </h1>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "0.9rem" }}>
          {items.map((item, i) => (
            <li
              key={item.name}
              data-element="reach.rank.item"
              data-rank={i + 1}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "2rem" }}
            >
              <span style={{ fontSize: i === 0 ? "2.5rem" : "1.05rem", lineHeight: 1.1 }}>{item.name}</span>
              <span className="mono" style={{ fontSize: i === 0 ? "2.5rem" : "1.05rem", lineHeight: 1.1 }}>
                {item.value}
              </span>
            </li>
          ))}
        </ol>
        <p style={{ margin: 0 }}>
          <Link href="/reach/first">Back to the first look</Link>
        </p>
      </section>
    </main>
  );
}
