import { getSprintCount } from "@/lib/product-metrics";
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
            <div data-element="home.scaffold.update">
              <Reversal sprint={1} department="Essence" rotate={1.5} anchor="start" scale={1}>
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <div data-element="home.scaffold.brand" style={{ margin: "2rem 0", maxWidth: "100%" }}>
              <Reversal sprint={6} department="Brand" rotate={-1.5} anchor="start" scale={0.95}>
                <div data-element="home.scaffold.brand.update.sprint-6" style={{ maxWidth: "100%" }}>
                  <div
                    data-element="home.scaffold.brand.update.sprint-6.rule"
                    aria-hidden="true"
                    style={{ height: "4px", background: "var(--era-accent)", margin: "0 0 0.75rem" }}
                  />
                  <p className="prose" style={{ margin: 0, color: "var(--era-ink)" }}>
                    The heading on the homepage loses its blue shadow. The blue block near the top becomes a thin rule above the
                    heading. The foundation card returns to the standard card size and reads after the heading. The ink and reach
                    values stay as they are.
                  </p>
                </div>
              </Reversal>
              <Deprecated era={era} sprint={6} />
              <Reversal sprint={5} department="Growth" rotate={-1.5} anchor="start" scale={1}>
                <div
                  data-element="home.scaffold.brand.update"
                  style={{
                    padding: "1.25rem 1.5rem",
                    background: "var(--era-accent)",
                    color: "var(--era-ink)",
                    border: "1px solid var(--era-ink)",
                    borderRadius: "0",
                    maxWidth: "100%",
                    overflowWrap: "anywhere",
                  }}
                >
                  <p className="label" style={{ margin: 0, fontSize: "1.5rem", lineHeight: 1.3 }}>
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
    </main>
  );
}
