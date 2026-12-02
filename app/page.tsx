import Link from "next/link";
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
            <div data-element="home.scaffold.update" style={{ marginLeft: "min(40%, 20rem)" }}>
              <Reversal sprint={1} department="Essence" rotate={1.5} anchor="start" scale={1}>
                <p className="prose">Foundation, Sprint 0</p>
              </Reversal>
            </div>
            <Scaffold label="Building" />
            <Deprecated era={era} sprint={1} />
          </div>
        </Reveal>
      </Scene>
      <Scene>
        <Reveal>
          <div data-element="home.begin" className="panel" style={{ display: "inline-block" }}>
            <Link
              href="/begin"
              className="heading"
              data-action="main"
              style={{
                display: "inline-block",
                background: "var(--era-accent)",
                color: "var(--era-ground)",
                borderRadius: "var(--era-radius)",
                padding: "0.6rem 1.2rem",
              }}
            >
              Begin
            </Link>
          </div>
        </Reveal>
        <Reveal>
          <div data-element="home.begin.reading" style={{ maxWidth: "64ch", marginTop: "24px", transform: "rotate(0.6deg)", transformOrigin: "left top" }}>
            <p className="prose">This box starts the begin flow.</p>
            <p className="prose">It asks one question and takes one press.</p>
            <p className="prose">Nothing is asked for; only counts are kept.</p>
          </div>
        </Reveal>
      </Scene>
    </main>
  );
}
