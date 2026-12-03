import Link from "next/link";
import { getSprintCount } from "@/lib/product-metrics";
import { Deprecated, Layer, Line, Reversal, Reveal, Scaffold, Scene, eraForSprint } from "@/design";
import { button } from "@/app/components/styles";
import { ReachSection } from "@/app/components/ReachSection";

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
          <div data-element="home.line" id="line">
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
              <div
                data-element="home.scaffold.brand.update-slot"
                style={{ width: "66%", marginLeft: "auto", maxWidth: "100%" }}
              >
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
                    <p className="label" style={{ margin: 0, fontSize: "1.5rem", lineHeight: 1.3 }}>
                      The foundation card stays square to the grid, in one solid color, with one line of type and no tilt, and it is the largest card on the page, so it is the first thing a visitor reads.
                    </p>
                  </div>
                </Reversal>
              </div>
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
              <div data-element="home.scaffold.brand.clear" style={{ marginTop: "2.5rem", maxWidth: "100%" }}>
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
        <div id="begin" data-element="home.begin" style={{ marginTop: "3rem", maxWidth: "100%" }}>
          <div
            data-element="home.begin.box"
            style={{
              padding: "1.25rem 1.5rem",
              background: "var(--era-second)",
              color: "var(--era-ink)",
              borderRadius: "var(--era-radius)",
              maxWidth: "100%",
            }}
          >
            <p className="heading" style={{ margin: "0 0 1rem" }}>
              What brings you here?
            </p>
            <Link href="/begin" data-action="main" style={button}>
              Begin
            </Link>
          </div>
          <div data-element="home.begin.reading" style={{ marginTop: "1rem", maxWidth: "64ch" }}>
            <p className="prose" data-element="home.begin.reading.line">
              The box opens one question: what brought you here today.
            </p>
            <p className="prose" data-element="home.begin.reading.line">
              Press Begin to answer it with one of three choices.
            </p>
            <p className="prose" data-element="home.begin.reading.line">
              Each choice is counted as a total, and nothing you type is kept.
            </p>
          </div>
        </div>
        {await ReachSection()}
        <section
          data-element="home.brand-eras"
          id="where-the-brand-has-been"
          style={{ marginTop: "3rem", maxWidth: "100%", borderTop: "1px solid var(--era-ink)", paddingTop: "1rem" }}
        >
          <h2
            className="heading"
            style={{
              fontSize: "clamp(1.4rem, 3vw, 2rem)",
              margin: "0 0 0.75rem",
              color: "var(--era-ink)",
              display: "inline-block",
              transform: "rotate(-1deg)",
              transformOrigin: "left center",
            }}
          >
            Where the brand has been
          </h2>
          <p className="prose" style={{ margin: "0 0 1rem" }}>
            The eras page sets the brand restatements side by side, oldest first, and asks whether the product is still the one it was on its first day.
          </p>
          <Link href="/brand/eras" data-action="main" style={{ color: "var(--era-accent)" }}>
            Brand eras
          </Link>
        </section>
        <p data-element="home.ink-link" style={{ marginTop: "2rem" }}>
          <Link href="/essence/ink" style={{ color: "var(--era-accent)" }}>
            Ink and sizes
          </Link>
        </p>
        <p data-element="home.where-link" style={{ marginTop: "1rem" }}>
          <Link href="/essence/where" style={{ color: "var(--era-accent)" }}>
            Where you are
          </Link>
        </p>
      </Scene>
    </main>
  );
}
