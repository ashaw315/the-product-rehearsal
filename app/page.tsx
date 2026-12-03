import Link from "next/link";
import { getEngagement, getFeatureCount, getNorthStar, getSprintCount, getVelocity } from "@/lib/product-metrics";
import { buttonStyle } from "./components/ui";
import { readMetric } from "./components/metric-read";
import { Deprecated, Layer, Line, Reversal, Reveal, Scaffold, Scene, eraForSprint } from "@/design";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The homepage. The hero holds the line, and the product is still being built.
export default async function Home() {
  const era = eraForSprint(await currentSprint());
  const [northStar, engagement, velocity, features] = await Promise.all([
    readMetric(() => getNorthStar()),
    readMetric(() => getEngagement()),
    readMetric(() => getVelocity()),
    readMetric(() => getFeatureCount()),
  ]);
  const reach = [
    { label: "North star", value: northStar },
    { label: "Engagement", value: engagement },
    { label: "Velocity", value: velocity },
    { label: "Features", value: features },
  ];

  return (
    <main className="pad">
      <Scene className="hero">
        <Layer depth={0.2}>
          <div data-element="home.line">
            <Line era={era} />
          </div>
        </Layer>
        <Reveal>
          <div data-element="home.scaffold" id="foundation">
            <div data-element="home.scaffold.update">
              <Reversal sprint={1} department="Essence">
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <div data-element="home.scaffold.brand" style={{ margin: "2rem 0", maxWidth: "100%" }}>
              <div
                data-element="home.scaffold.brand.update-slot"
                style={{ display: "grid", width: "100%", maxWidth: "100%" }}
              >
                <Reversal sprint={8} department="Growth">
                  <p className="label" style={{ margin: "0 0 0.5rem" }}>
                    Updated in Sprint 8
                  </p>
                  <p className="prose" style={{ margin: 0 }}>
                    This slot holds the newest decision for the brand. It sits at the full width of the card it replaces, and the
                    decision it replaces stays visible beneath it, labeled Earlier decision.
                  </p>
                </Reversal>
                <p className="label" style={{ margin: "1rem 0 0.5rem" }}>
                  Earlier decision
                </p>
                <Reversal sprint={5} department="Growth">
                  <div
                    data-element="home.scaffold.brand.update"
                    style={{
                      padding: "1.25rem 1.5rem",
                      background: "var(--era-ground)",
                      color: "var(--era-ink)",
                      border: "1px solid var(--era-ink)",
                      borderRadius: "0",
                      maxWidth: "100%",
                      overflowWrap: "anywhere",
                    }}
                  >
                    <p className="label" style={{ margin: 0, fontSize: "1.5rem", lineHeight: 1.3, color: "var(--era-ink)" }}>
                      The foundation card stays square to the grid, in one solid color, with one line of type and no tilt, and it is the largest card on the page, so it is the first thing a visitor reads.
                    </p>
                  </div>
                </Reversal>
              </div>
              <Deprecated era={era} sprint={5} />
              <Reversal sprint={4} department="Essence">
                <div
                  data-element="home.scaffold.brand.card"
                  style={{
                    padding: "0.75rem 1rem",
                    background: "var(--era-second)",
                    color: "var(--era-ink)",
                    borderLeft: "10px solid var(--era-accent)",
                    fontWeight: "var(--era-weight)",
                    maxWidth: "100%",
                    overflowWrap: "anywhere",
                  }}
                >
                  <p className="label" style={{ margin: 0 }}>
                    The foundation card stays square to the grid, in one solid color, with one line of type and no tilt.
                  </p>
                </div>
              </Reversal>
              <div data-element="home.scaffold.brand.clear" style={{ marginTop: "2.5rem", maxWidth: "100%" }}>
                <Reversal sprint={3} department="Brand">
                  <div style={{ padding: "1rem 1.25rem", borderLeft: "6px solid var(--era-accent)" }}>
                    <p className="prose" style={{ margin: 0 }}>
                      The foundation card sits inside the page grid at the width of the heading. It does not tilt and does
                      not run past the right edge of the screen. It states the ink figure of 0.245 and the reach figure of
                      0.253 in full, with the same words the foundation wrote. It is era 1 of the brand, and it is read as the
                      start of the record.
                    </p>
                  </div>
                </Reversal>
              </div>
              <Deprecated era={era} sprint={4} />
            </div>
            <div data-element="home.scaffold.growth">
              <Reversal sprint={2} department="Growth">
                <p className="label" style={{ color: "var(--era-accent)", margin: "0 0 0.5rem" }}>
                  Updated in Sprint 2 by Growth
                </p>
                <p style={{ fontSize: "2.25rem", lineHeight: 1.2, margin: 0 }}>
                  This card marks the foundation the product was built on in Sprint 0. The striped bar below it marks what
                  Sprint 1 replaced, and it stays visible so the change is on the record. Growth has made the meaning larger
                  so it can be read at a glance.
                </p>
              </Reversal>
            </div>
            <Deprecated era={era} sprint={3} />
            <Deprecated era={era} sprint={2} />
            <Scaffold label="Building" />
            <Deprecated era={era} sprint={1} />
          </div>
          <section data-element="home.reading" id="reading" className="prose" style={{ margin: "2.5rem 0 0" }}>
            <p style={{ margin: "0 0 0.5rem" }}>This page is the product&apos;s record, built in public.</p>
            <p style={{ margin: "0 0 0.5rem" }}>Each sprint adds to it, and nothing on it is removed.</p>
            <p style={{ margin: "0 0 1.25rem" }}>Press Begin to answer one question and read the record.</p>
            <Link data-element="home.reading.begin" data-action="main" href="/begin" style={buttonStyle}>
              Begin
            </Link>
          </section>
          <section data-element="home.reach" id="reach" style={{ margin: "3.5rem 0 0" }}>
            <h2 className="heading" style={{ margin: "0 0 1.5rem" }}>
              Reach
            </h2>
            <dl style={{ display: "grid", gridTemplateColumns: "max-content 1fr", gap: "1.25rem 2.5rem", margin: 0 }}>
              {reach.map((f) => (
                <div key={f.label} style={{ display: "contents" }}>
                  <dt className="label" style={{ alignSelf: "center" }}>
                    {f.label}
                  </dt>
                  <dd className="metric" style={{ margin: 0, fontSize: "2.5rem", lineHeight: 1 }}>
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link data-element="home.reach.link" data-action="main" href="/reach" style={{ ...buttonStyle, marginTop: "2rem" }}>
              Give reach
            </Link>
          </section>
          <section data-element="home.brand-eras" id="brand-eras" style={{ margin: "4rem 0 0" }}>
            <h2 className="heading" style={{ margin: "0 0 1rem" }}>
              Where the brand has been
            </h2>
            <p className="prose" style={{ margin: "0 0 1.25rem" }}>
              The eras page lists each brand restatement, oldest first, with its statement.
            </p>
            <Link data-element="home.brand-eras.link" href="/brand/eras" style={buttonStyle}>
              Brand eras
            </Link>
          </section>
          <footer data-element="home.footer" id="footer" style={{ margin: "4rem 0 0", display: "flex", gap: "2rem" }}>
            <Link href="/essence/ink">Ink and sizes</Link>
            <Link href="/essence/where">Where you are</Link>
          </footer>
        </Reveal>
      </Scene>
    </main>
  );
}
