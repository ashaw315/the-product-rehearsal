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
    </main>
  );
}
