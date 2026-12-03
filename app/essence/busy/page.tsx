import Link from "next/link";
import { Scene } from "@/design";
import { tally, type Tally } from "@/lib/store";
import { PressChoices } from "@/app/components/PressChoices";

export const dynamic = "force-dynamic";

const STEPS = ["1", "2", "3", "4", "5"].map((n) => ({ value: n, label: n }));

// The busy scale: the visitor rates how busy the page feels, one to five. Each
// press is one count in busy-scale, which holds exactly these five keys.
export default async function BusyScale() {
  let answers: Tally = { total: 0, choices: {} };
  try {
    answers = await tally("busy-scale");
  } catch {
    answers = { total: 0, choices: {} };
  }

  return (
    <main className="pad">
      <Scene className="busy-scale">
        <section data-element="essence.busy" style={{ maxWidth: "36rem" }}>
          <h1 className="heading" style={{ margin: "0 0 0.75rem", textAlign: "left" }}>
            How busy does this page feel?
          </h1>
          <p style={{ margin: "0 0 2rem" }}>
            Presses so far: <span className="mono" data-element="essence.busy.total">{answers.total}</span>
          </p>
          <div data-element="essence.busy.scale">
            <PressChoices collection="busy-scale" options={STEPS} initial={answers.choices ?? {}} row />
          </div>
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/essence/ink" style={{ color: "var(--era-accent)" }}>
              Back to ink and sizes
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
