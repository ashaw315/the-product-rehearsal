import Link from "next/link";
import { Scene } from "@/design";
import { tally } from "@/lib/store";
import { CountPress } from "@/app/components/CountPress";

export const dynamic = "force-dynamic";

// The reach page: one button adds one to the company's reach count. The count
// is the only thing shown, so a visitor sees their addition in the whole.
export default async function Reach() {
  let total = 0;
  try {
    total = (await tally("reach-presses")).total;
  } catch {
    total = 0;
  }

  return (
    <main className="pad">
      <Scene className="reach">
        <section data-element="reach.give" style={{ maxWidth: "40rem", margin: "0 auto", textAlign: "center" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem" }}>
            Reach
          </h1>
          <div data-element="reach.button">
            <CountPress collection="reach-presses" label="Give reach" initial={total} />
          </div>
          <p data-element="reach.count.note" style={{ margin: "1rem 0 0" }}>
            This count is the total reach given so far
          </p>
          <p style={{ margin: "3rem 0 0", display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/reach/sizes" style={{ color: "var(--era-accent)" }}>
              Reach by page
            </Link>
            <Link href="/reach/choose" style={{ color: "var(--era-accent)" }}>
              Choose one
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
