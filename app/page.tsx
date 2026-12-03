import Link from "next/link";
import { getEngagement, getFeatureCount, getNorthStar, getSprintCount, getVelocity } from "@/lib/product-metrics";
import { Deprecated, Layer, Line, Reversal, Reveal, Scaffold, Scene, eraForSprint } from "@/design";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The product's own figures for the Reach section, each awaited here. A figure
// that can't be read shows as zero rather than failing the page.
async function reachFigures() {
  try {
    const [northStar, engagement, velocity, features] = await Promise.all([
      getNorthStar(),
      getEngagement(),
      getVelocity(),
      getFeatureCount(),
    ]);
    return [
      { key: "north-star", label: "North star", value: northStar },
      { key: "engagement", label: "Engagement", value: engagement },
      { key: "velocity", label: "Velocity", value: velocity },
      { key: "features", label: "Features", value: features },
    ];
  } catch {
    return [
      { key: "north-star", label: "North star", value: 0 },
      { key: "engagement", label: "Engagement", value: 0 },
      { key: "velocity", label: "Velocity", value: 0 },
      { key: "features", label: "Features", value: 0 },
    ];
  }
}

// The homepage. The hero holds the line, and the product is still being built.
export default async function Home() {
  const sprint = await currentSprint();
  const era = eraForSprint(sprint);
  // The Reach figures show from the first sprint on; the Sprint 0 homepage has none.
  const figures = sprint > 0 ? await reachFigures() : null;

  return (
    <main className="pad">
      <Scene className="hero">
        <Layer depth={0.2}>
          <div data-element="home.line">
            <Line era={era} />
          </div>
        </Layer>
        <section data-element="home.reading" style={{ margin: "2.5rem 0" }}>
          <p className="prose" style={{ margin: "0 0 1.25rem" }}>
            This is the product, built in public one sprint at a time.
          </p>
          <p className="prose" style={{ margin: "0 0 1.25rem" }}>
            The line above is its current era, and it changes with each release.
          </p>
          <p className="prose" style={{ margin: "0 0 1.75rem" }}>
            Press the button to answer one question, and see what others chose.
          </p>
          <Link
            href="/begin"
            data-element="home.reading.begin"
            style={{ display: "inline-block", padding: "0.5rem 1rem", border: "1px solid var(--era-ink)", color: "var(--era-ink)" }}
          >
            Begin
          </Link>
        </section>
        <Reveal>
          <div data-element="home.scaffold">
            <div data-element="home.scaffold.update">
              <Reversal sprint={1} department="Essence" rotate={1.5} anchor="start" scale={1}>
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <div data-element="home.scaffold.brand" style={{ margin: "2rem 0", maxWidth: "100%" }}>
              <Reversal sprint={5} department="Growth" rotate={-1.5} anchor="start" scale={0.9}>
                <div
                  data-element="home.scaffold.brand.update"
                  style={{
                    padding: "1.25rem 1.5rem",
                    background: "var(--era-accent)",
                    color: "var(--era-ground)",
                    border: "1px solid var(--era-ink)",
                    borderRadius: "0",
                    maxWidth: "100%",
                    overflowWrap: "anywhere",
                  }}
                >
                  <p className="label" style={{ margin: 0, fontSize: "1rem", lineHeight: 1.3 }}>
                    The foundation card stays square to the grid, in one solid color, with one line of type and no tilt, and it is the largest card on the page, so it is the first thing a visitor reads.
                  </p>
                </div>
              </Reversal>
              <Deprecated era={era} sprint={5} />
              <Reversal sprint={4} department="Essence" rotate={0} anchor="start" scale={1}>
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
              <Reversal sprint={3} department="Brand" rotate={-1.2} anchor="start" scale={0.95}>
                <div style={{ padding: "1rem 1.25rem", borderLeft: "6px solid var(--era-accent)" }}>
                  <p className="prose" style={{ margin: 0 }}>
                    The foundation card sits inside the page grid at the width of the heading. It does not tilt and does
                    not run past the right edge of the screen. It states the ink figure of 0.245 and the reach figure of
                    0.253 in full, with the same words the foundation wrote. It is era 1 of the brand, and it is read as the
                    start of the record.
                  </p>
                </div>
              </Reversal>
              <Deprecated era={era} sprint={4} />
            </div>
            <div data-element="home.scaffold.growth">
              <Reversal sprint={2} department="Growth" rotate={-1.5} anchor="start" scale={1.05}>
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
        </Reveal>
      </Scene>
      <section data-element="home.brand-eras" style={{ margin: "3rem 0", padding: "2rem 0", background: "var(--era-second)" }}>
        <h2
          className="label"
          style={{ margin: "0 0 1rem", color: "var(--era-ink)", transform: "rotate(-0.6deg)", transformOrigin: "left top" }}
        >
          Where the brand has been
        </h2>
        <p className="prose" style={{ margin: "0 0 1rem", color: "var(--era-ink)" }}>
          The brand eras page sets out each restatement of the brand, oldest first.
        </p>
        <Link href="/brand/eras" data-element="home.brand-eras.link" style={{ color: "var(--era-accent)" }}>
          Brand eras
        </Link>
      </section>
      {figures ? (
      <section data-element="home.reach" style={{ margin: "4rem 0 2rem" }}>
        <h2 className="heading" style={{ margin: "0 0 2rem" }}>
          Reach
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(10rem, 1fr))", gap: "2.5rem" }}>
          {figures.map((f) => (
            <div key={f.key} data-element={`home.reach.${f.key}`}>
              <p className="label" style={{ margin: "0 0 0.5rem" }}>
                {f.label}
              </p>
              <p style={{ margin: 0, fontFamily: "var(--era-face)", fontSize: "3.5rem", lineHeight: 1, color: "var(--era-ink)" }}>
                {f.value}
              </p>
            </div>
          ))}
        </div>
        <p style={{ margin: "2rem 0 0" }}>
          <Link href="/reach" data-element="home.reach.link">
            Give reach
          </Link>
        </p>
      </section>
      ) : null}
      <footer data-element="home.footer" style={{ margin: "3rem 0 1rem" }}>
        <Link href="/essence/ink" data-element="home.footer.ink">
          Ink and sizes
        </Link>
      </footer>
    </main>
  );
}
