import Link from "next/link";
import { Scene } from "@/design";
import { tally } from "@/lib/store";

export const dynamic = "force-dynamic";

// The thanks page after a first look choice: the running count of first-look
// choices, and one way back to the homepage.
export default async function FirstLookThanks() {
  let total = 0;
  try {
    total = (await tally("first-look")).total;
  } catch {
    total = 0;
  }

  return (
    <main className="pad">
      <Scene className="reach-thanks">
        <section data-element="reach.thanks" style={{ maxWidth: "36rem" }}>
          <p style={{ margin: "0 0 0.5rem", fontSize: "1.25rem" }}>Your choice is counted. First looks so far:</p>
          <output data-element="reach.thanks.count" style={{ display: "block", fontSize: "3.5rem", lineHeight: 1, margin: "0 0 2.5rem" }}>
            {total}
          </output>
          <Link href="/" data-action="main" style={{ color: "var(--era-accent)" }}>
            Return to the homepage
          </Link>
        </section>
      </Scene>
    </main>
  );
}
