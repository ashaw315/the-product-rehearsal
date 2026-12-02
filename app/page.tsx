import {
  getEngagement,
  getFeatureCount,
  getNorthStar,
  getSprintCount,
  getVelocity,
} from "@/lib/product-metrics";
import { Deprecated, Layer, Line, Reversal, Reveal, Scaffold, Scene, eraForSprint } from "@/design";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// One product figure, as text. A figure the store can't read shows a dash, so
// the rest of the page still renders.
async function figure(read: () => Promise<number>): Promise<string> {
  try {
    return String(await read());
  } catch {
    return "—";
  }
}

// The homepage. The hero holds the line, and the product is still being built.
export default async function Home() {
  const era = eraForSprint(await currentSprint());
  const [northStar, engagement, velocity, features] = await Promise.all([
    figure(() => getNorthStar()),
    figure(() => getEngagement()),
    figure(() => getVelocity()),
    figure(() => getFeatureCount()),
  ]);
  const reach = [
    { id: "north-star", label: "North star", value: northStar },
    { id: "engagement", label: "Engagement", value: engagement },
    { id: "velocity", label: "Velocity", value: velocity },
    { id: "features", label: "Features", value: features },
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
          <div data-element="home.scaffold">
            <div data-element="home.scaffold.update" style={{ margin: "0 0 2rem", maxWidth: "100%" }}>
              <Reversal sprint={1} department="Essence" rotate={1.5} anchor="start" scale={1}>
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <div data-element="home.scaffold.brand" style={{ margin: "2rem 0", maxWidth: "100%" }}>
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
            <div data-element="home.scaffold.growth" style={{ margin: "2rem 0 0", maxWidth: "100%" }}>
              <Reversal sprint={2} department="Growth" rotate={-0.5} anchor="start" scale={1}>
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
      <Scene className="reading">
        <Reveal>
          <section data-element="home.reading" style={{ maxWidth: "64ch", margin: "2rem 0 0" }}>
            <p style={{ margin: 0 }}>The box above says what the product is, in its own words.</p>
            <p style={{ margin: 0 }}>Each update is placed over the last, and the record keeps both.</p>
            <p style={{ margin: 0 }}>Press Begin to answer one question and go on.</p>
            <a
              data-element="home.reading.begin"
              href="/begin"
              style={{
                display: "inline-block",
                marginTop: "1rem",
                padding: "0.6rem 1.1rem",
                background: "var(--era-accent)",
                color: "var(--era-ground)",
                textDecoration: "none",
              }}
            >
              Begin
            </a>
          </section>
        </Reveal>
      </Scene>
      <Scene className="reach">
        <Reveal>
          <section data-element="home.reach" style={{ margin: "3rem 0 0" }}>
            <h2 className="heading" data-element="home.reach.title" style={{ margin: "0 0 1.5rem" }}>
              Reach
            </h2>
            <div
              className="rule-top"
              data-element="home.reach.figures"
              style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem", paddingTop: "1.5rem" }}
            >
              {reach.map((r) => (
                <div key={r.id} data-element={`home.reach.${r.id}`}>
                  <p className="declarative" style={{ margin: 0 }}>
                    {r.value}
                  </p>
                  <p className="label" style={{ color: "var(--era-accent)", margin: "0.5rem 0 0" }}>
                    {r.label}
                  </p>
                </div>
              ))}
            </div>
            <p style={{ margin: "1.5rem 0 0" }}>
              <a data-element="home.reach.link" data-action="main" href="/reach">
                Give reach
              </a>
            </p>
          </section>
        </Reveal>
      </Scene>
      <Scene className="brand-history">
        <Reveal>
          <section
            data-element="home.brand-history"
            style={{ margin: "4rem 0 0", padding: "2rem 0 0", borderTop: "var(--rule)" }}
          >
            <h2 className="heading" data-element="home.brand-history.title" style={{ margin: "0 0 1rem" }}>
              Where the brand has been
            </h2>
            <p style={{ margin: 0 }}>
              The eras page lists the three brand statements, oldest first, and what changed between them.{" "}
              <a href="/brand/eras">Brand eras</a>
            </p>
          </section>
        </Reveal>
      </Scene>
    </main>
  );
}
