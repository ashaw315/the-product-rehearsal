import Link from "next/link";
import { getSprintCount } from "@/lib/product-metrics";
import { Deprecated, Layer, Line, Reversal, Reveal, Scaffold, Scene, eraForSprint } from "@/design";
import { Reach, readReachFigures } from "@/app/components/Reach";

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
  const figures = await readReachFigures();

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
            <div data-element="home.scaffold.update" style={{ marginLeft: "-1.5rem", marginBottom: "4rem" }}>
              <Reversal sprint={1} department="Essence" rotate={1.5} anchor="start" scale={1}>
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <div data-element="home.scaffold.growth">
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
            <div data-element="home.scaffold.bars" style={{ marginTop: "2.5rem", marginBottom: "48px" }}>
              <Deprecated era={era} sprint={2} />
            </div>
            <div data-element="home.scaffold.lower" style={{ marginBottom: "2.5rem" }}>
              <Scaffold label="Building" />
              <Deprecated era={era} sprint={1} />
            </div>
          </div>
        </Reveal>
        <div data-element="home.reading" style={{ borderTop: "var(--era-rule)", paddingTop: "1.25rem", maxWidth: "64ch" }}>
          <p className="prose" style={{ fontWeight: 400, margin: "0 0 0.5rem" }}>
            The box above marks the foundation this product was built on.
          </p>
          <p className="prose" style={{ fontWeight: 400, margin: "0 0 0.5rem" }}>
            Begin asks one question: what brought you here today?
          </p>
          <p className="prose" style={{ fontWeight: 400, margin: "0 0 0.5rem" }}>
            Your answer is counted as a choice, and no words are kept.
          </p>
          <Link
            href="/begin"
            className="label"
            style={{
              display: "inline-block",
              marginTop: "1rem",
              padding: "0.6rem 1.1rem",
              borderRadius: "6px",
              background: "var(--era-accent)",
              color: "var(--era-ground)",
              textDecoration: "none",
            }}
          >
            Begin
          </Link>
        </div>
      </Scene>
      <Scene className="reach">
        <Reveal>
          <Reach figures={figures} />
        </Reveal>
      </Scene>
    </main>
  );
}
