import { getSprintCount } from "@/lib/product-metrics";
import { tally } from "@/lib/store";
import { ERAS } from "@/design";
import { Frame } from "@/app/components/Frame";
import { Bars } from "@/app/components/Bars";
import { CountPress } from "@/app/components/CountPress";
import { sprintsHeld } from "./held";

export const dynamic = "force-dynamic";

// /brand/weight: each brand era as a row sized by the sprints it holds, largest
// first. The day-one vote is the first entry and is not altered.
export default async function BrandWeight() {
  const [sprintCount, votes, sizes] = await Promise.all([
    getSprintCount().catch(() => 0),
    tally("day-one-answers").then((t) => t.choices ?? {}).catch(() => ({}) as Record<string, number>),
    tally("era-size").then((t) => t.choices ?? {}).catch(() => ({}) as Record<string, number>),
  ]);
  const rows = ERAS.map((era) => ({ key: era.name, label: era.name, value: sprintsHeld(era, sprintCount) })).sort(
    (a, b) => b.value - a.value,
  );
  const largest = rows[0]?.key ?? ERAS[0].name;

  return (
    <Frame element="brand.weight.page">
      <h1 className="heading" style={{ margin: "0 0 1.5rem", color: "var(--era-ink)" }}>
        The brand by sprints held
      </h1>
      <p data-element="brand.weight.vote" className="prose" style={{ margin: "0 0 1.5rem" }}>
        Day-one vote: yes {votes.yes ?? 0}, no {votes.no ?? 0}
      </p>
      <div style={{ maxWidth: "70%", marginBottom: "2rem" }}>
        <Bars element="brand.weight.eras" rows={rows} />
      </div>
      <CountPress
        element="brand.weight.size"
        collection="era-size"
        label="Size this era"
        initial={sizes[largest] ?? 0}
        choice={largest}
      />
    </Frame>
  );
}
