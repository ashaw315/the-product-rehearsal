import Link from "next/link";
import { getEngagement, getFeatureCount, getNorthStar, getSprintCount, getVelocity } from "@/lib/product-metrics";
import { Deprecated, Layer, Line, Reversal, Reveal, Scaffold, Scene, eraForSprint } from "@/design";
import { actionButton, faceOnly, heat, tilt } from "@/app/components/craft";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// A metric read that never fails the page: with no database the figure is 0.
async function safely(read: () => Promise<number>): Promise<number> {
  try {
    return await read();
  } catch {
    return 0;
  }
}

// The Reach figures, read by awaiting the product's own metric functions.
async function reachFigures() {
  const [northStar, engagement, velocity, features] = await Promise.all([
    safely(() => getNorthStar()),
    safely(() => getEngagement()),
    safely(() => getVelocity()),
    safely(() => getFeatureCount()),
  ]);
  return [
    { id: "home.reach.north-star", label: "North star", value: northStar },
    { id: "home.reach.engagement", label: "Engagement", value: engagement },
    { id: "home.reach.velocity", label: "Velocity", value: velocity },
    { id: "home.reach.features", label: "Features", value: features },
  ];
}

// The homepage. The hero holds the line, and the product is still being built.
export default async function Home() {
  const era = eraForSprint(await currentSprint());
  const figures = await reachFigures();

  return (
    <main className="pad">
      <Scene className="hero">
        <Layer depth={0.2}>
          <div data-element="home.line">
            <Line era={era} />
          </div>
        </Layer>
        <Reveal>
          <div data-element="home.scaffold">
            <div data-element="home.scaffold.update" style={{ maxWidth: "100%", marginLeft: 0 }}>
              <Reversal sprint={1} department="Essence" rotate={1.5} anchor="start" scale={1}>
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <div data-element="home.scaffold.brand" style={{ margin: "2rem 0", maxWidth: "100%" }}>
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
              {/* Clears the Sprint 4 card's lower edge: the tilt lifts its top-right corner. */}
              <div style={{ paddingTop: "2rem" }}>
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
              </div>
              {/* A full card-height of air above the Sprint 4 band, so the stack breathes. */}
              <div data-element="home.scaffold.brand.breath" style={{ paddingTop: "10rem" }}>
                <Deprecated era={era} sprint={4} />
              </div>
            </div>
            <div data-element="home.scaffold.growth" style={{ paddingBottom: "1.5rem", maxWidth: "100%", marginLeft: 0 }}>
              <Reversal sprint={2} department="Growth" rotate={-1.5} anchor="start" scale={0.95}>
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
            <div style={{ maxWidth: "100%", overflow: "hidden" }}>
              <Deprecated era={era} sprint={3} />
              <Deprecated era={era} sprint={2} />
            </div>
            <Scaffold label="Building" />
            <Deprecated era={era} sprint={1} />
            <Link href="/begin" data-element="home.scaffold.begin" data-action="main" className="mono" style={{ ...actionButton, marginTop: "1.25rem" }}>
              Begin
            </Link>
          </div>
        </Reveal>
        <section data-element="home.plain" style={{ ...faceOnly, margin: "2rem 0 0", fontSize: "1.05rem", lineHeight: 1.55, maxWidth: "64ch" }}>
          <p style={{ margin: "0 0 0.5rem" }}>The box above says what the product is building.</p>
          <p style={{ margin: "0 0 0.5rem" }}>Press Begin to answer one question about why you came.</p>
          <p style={{ margin: 0 }}>Your answer is counted as a number, and nothing you type is kept.</p>
        </section>
      </Scene>
      <Scene>
        <Reveal>
          <section data-element="home.reach" className="panel" style={{ margin: "3rem 0 0" }}>
            <h2 className="heading" style={{ margin: "0 0 1rem" }}>
              Reach
            </h2>
            <div className="metrics">
              {figures.map((f) => (
                <div key={f.id} className="metric" data-element={f.id}>
                  <span className="label">{f.label}</span>
                  <span className="value" style={{ ...tilt(1), ...heat, paddingLeft: "0.5rem" }}>
                    {f.value}
                  </span>
                </div>
              ))}
            </div>
            <Link href="/reach" data-element="home.reach.link" data-action="main" className="mono" style={{ ...actionButton, marginTop: "1.25rem" }}>
              Give reach
            </Link>
          </section>
        </Reveal>
      </Scene>
      <Scene>
        <Reveal>
          <section data-element="home.eras" className="panel" style={{ ...heat, margin: "3rem 0 0" }}>
            <h2 className="heading" style={{ ...tilt(1), margin: "0 0 0.75rem" }}>
              Where the brand has been
            </h2>
            <p className="prose" style={{ margin: "0 0 1.25rem" }}>
              The eras page sets out each restatement of the brand, oldest first.
            </p>
            <Link href="/brand/eras" data-element="home.eras.link" data-action="main" className="mono" style={actionButton}>
              Brand eras
            </Link>
          </section>
        </Reveal>
      </Scene>
      <section data-element="home.ink-link" style={{ margin: "3rem 0 0" }}>
        <Link href="/essence/ink" className="label">
          Ink and sizes ledger
        </Link>
      </section>
    </main>
  );
}
