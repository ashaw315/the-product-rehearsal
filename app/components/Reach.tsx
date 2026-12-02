import Link from "next/link";
import { getEngagement, getFeatureCount, getNorthStar, getVelocity } from "@/lib/product-metrics";

export type ReachFigure = { label: string; value: string };

// One figure, read by awaiting its metric. If the read fails, the figure shows
// a dash, so the section still renders when the database can't be reached.
async function figure(read: () => Promise<number>): Promise<string> {
  try {
    const value = await read();
    return Number.isFinite(value) ? value.toLocaleString("en-US") : "—";
  } catch {
    return "—";
  }
}

// Reads the product's four figures, awaiting each metric function. The page
// awaits this in its server component and passes the figures to Reach.
export async function readReachFigures(): Promise<ReachFigure[]> {
  const [northStar, engagement, velocity, features] = await Promise.all([
    figure(() => getNorthStar()),
    figure(() => getEngagement()),
    figure(() => getVelocity()),
    figure(() => getFeatureCount()),
  ]);
  return [
    { label: "North star", value: northStar },
    { label: "Engagement", value: engagement },
    { label: "Velocity", value: velocity },
    { label: "Features", value: features },
  ];
}

// The Reach section: the product's own four figures, in a two-by-two grid
// below the hero, with a link to give reach.
export function Reach({ figures }: { figures: ReachFigure[] }) {
  return (
    <div data-element="home.reach" style={{ borderTop: "var(--era-rule)", padding: "3rem 0 4rem" }}>
      <h2 className="heading" style={{ margin: "0 0 2rem" }}>
        Reach
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          borderLeft: "1px solid var(--ink-12)",
          borderTop: "1px solid var(--ink-12)",
        }}
      >
        {figures.map((f) => (
          <div
            key={f.label}
            className="metric"
            style={{ borderRight: "1px solid var(--ink-12)", borderBottom: "1px solid var(--ink-12)" }}
          >
            <span className="label" style={{ color: "var(--era-accent)" }}>
              {f.label}
            </span>
            <span className="value" style={{ fontSize: "4.2rem" }}>
              {f.value}
            </span>
          </div>
        ))}
      </div>
      <Link href="/reach" className="label" style={{ display: "inline-block", marginTop: "1.5rem" }}>
        Give reach
      </Link>
    </div>
  );
}
