import Link from "next/link";
import { readTally } from "../../../components/store-read";

export const dynamic = "force-dynamic";

// The four reaches, as they are kept in reach-picks.
const KEYS = ["more readers", "more builders", "more visitors", "more trust"];

// PM-8-45: the thanks page after a reach pick. It states how many visitors chose
// the pick just made, read from reach-picks, in one plain sentence.
export default async function PickThanks({ searchParams }: { searchParams: Promise<{ choice?: string | string[] }> }) {
  const { choice } = await searchParams;
  const picked = typeof choice === "string" && KEYS.includes(choice) ? choice : null;
  const counts = await readTally("reach-picks");
  return (
    <main className="pad" data-element="reach.pick.thanks.page">
      <section data-element="reach.pick.thanks" style={{ display: "grid", gap: "2rem", maxWidth: "36rem" }}>
        {picked ? (
          <p style={{ margin: 0 }} data-element="reach.pick.thanks.count">
            {counts.choices[picked] ?? 0} visitors have chosen {picked}.
          </p>
        ) : (
          <p style={{ margin: 0 }}>Choose a reach to see how many visitors chose it.</p>
        )}
        <p style={{ margin: 0 }}>
          <Link href="/reach/pick">Back to the picks</Link>
        </p>
      </section>
    </main>
  );
}
