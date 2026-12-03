import Link from "next/link";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// PM-8-27: the thanks page after a first-look choice, with the running count of
// those choices and one way home.
export default async function FirstLookThanks() {
  const counts = await readTally("first-look");
  return (
    <main className="pad" data-element="reach.thanks.page">
      <section data-element="reach.thanks" style={{ display: "grid", gap: "2rem", maxWidth: "36rem" }}>
        <p style={{ margin: 0 }}>Thank you for your first look.</p>
        <p className="mono" style={{ margin: 0 }}>
          First-look choices so far: {counts.total}
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/" data-action="main" data-element="reach.thanks.home">
            Return to the homepage
          </Link>
        </p>
      </section>
    </main>
  );
}
