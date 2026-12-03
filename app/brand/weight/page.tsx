import Link from "next/link";
import { ERAS, eraForSprint } from "@/design";
import { getSprintCount } from "@/lib/product-metrics";
import CountPress from "@/app/components/CountPress";
import { readTally } from "@/app/components/read-tally";

export const dynamic = "force-dynamic";

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// The brand weight: each era as a card sized by the number of sprints it holds,
// the largest first. The day-one vote is the first entry and is shown as it is.
export default async function BrandWeight() {
  const sprints = await currentSprint();
  const held = new Map<string, number>();
  for (let s = 1; s <= sprints; s++) {
    const name = eraForSprint(s).name;
    held.set(name, (held.get(name) ?? 0) + 1);
  }
  const cards = ERAS.filter((e) => held.has(e.name))
    .map((e) => ({ name: e.name, sprints: held.get(e.name) ?? 0 }))
    .sort((a, b) => b.sprints - a.sprints);
  const largest = Math.max(1, ...cards.map((c) => c.sprints));
  const vote = await readTally("day-one-answers");
  const leader = cards[0]?.name ?? ERAS[0].name;

  return (
    <main className="pad" data-element="brand.weight.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="brand.weight.heading" style={{ margin: "0 0 2.5rem" }}>
        Brand weight
      </h1>
      <div data-element="brand.weight.day-one" style={{ maxWidth: "40rem", margin: "0 0 2rem", padding: "1rem 0", borderTop: "1px solid var(--era-ink)" }}>
        <p className="label" style={{ margin: 0, color: "var(--era-ink)" }}>
          Day-one vote: yes {vote.choices?.yes ?? 0}, no {vote.choices?.no ?? 0}
        </p>
      </div>
      <div data-element="brand.weight.cards" style={{ maxWidth: "40rem" }}>
        {cards.map((c, i) => (
          <div
            key={c.name}
            data-element={`brand.weight.${c.name.toLowerCase().replace(/\s+/g, "-")}`}
            style={{
              width: `${Math.round((c.sprints / largest) * 1000) / 10}%`,
              margin: "0 0 1.5rem",
              padding: "1rem 1.25rem",
              background: "var(--era-second)",
              borderRadius: "8px",
              transform: i === 0 ? "rotate(-0.6deg)" : undefined,
              transformOrigin: "left top",
            }}
          >
            <p className="label" style={{ margin: "0 0 0.5rem", color: "var(--era-ink)" }}>
              {c.name}
            </p>
            <p style={{ margin: 0, fontFamily: "var(--era-face)", fontSize: "2rem", lineHeight: 1, color: "var(--era-accent)" }}>
              {c.sprints}
            </p>
          </div>
        ))}
      </div>
      <div data-element="brand.weight.press" style={{ margin: "2.5rem 0 0" }}>
        <CountPress
          element="brand.weight.size"
          collection="era-sizes"
          choice={leader}
          label="Size this era"
          initial={0}
          caption="sizings of the largest era so far"
        />
      </div>
      <p data-element="brand.weight.back" style={{ margin: "2rem 0 0" }}>
        <Link href="/brand/eras">Back to the brand eras</Link>
      </p>
    </main>
  );
}
