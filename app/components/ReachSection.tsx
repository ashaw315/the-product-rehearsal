import Link from "next/link";
import { getEngagement, getFeatureCount, getNorthStar, getVelocity } from "@/lib/product-metrics";
import { button, rule, tile } from "./styles";

// A metric that can't be read (no database yet) shows as zero, never as an error.
async function figure(read: () => Promise<number>): Promise<number> {
  try {
    return await read();
  } catch {
    return 0;
  }
}

// The product's own numbers, read from the metric functions and set large under
// the headline. Each figure is produced by awaiting its function here.
export async function ReachSection() {
  const [northStar, engagement, velocity, features] = await Promise.all([
    figure(() => getNorthStar()),
    figure(() => getEngagement()),
    figure(() => getVelocity()),
    figure(() => getFeatureCount()),
  ]);
  const figures = [
    { key: "north-star", label: "North star", value: northStar },
    { key: "engagement", label: "Engagement", value: engagement },
    { key: "velocity", label: "Velocity", value: velocity },
    { key: "features", label: "Features", value: features },
  ];

  return (
    <section data-element="home.reach" id="reach" style={{ marginTop: "3rem", maxWidth: "100%" }}>
      <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)" }}>
        Reach
      </h2>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", borderTop: rule, paddingTop: "1rem" }}>
        {figures.map((f) => (
          <div key={f.key} data-element={`home.reach.${f.key}`} style={{ minWidth: "8rem" }}>
            <p className="label" style={{ ...tile, margin: "0 0 0.5rem", display: "inline-block" }}>
              {f.label}
            </p>
            <p
              className="heading"
              data-element={`home.reach.${f.key}.value`}
              style={{ fontSize: "clamp(3rem, 8vw, 5rem)", lineHeight: 1, margin: 0, color: "var(--era-ink)" }}
            >
              {f.value}
            </p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "1.5rem" }}>
        <Link href="/reach" data-action="main" style={button}>
          Give reach
        </Link>
      </div>
    </section>
  );
}
