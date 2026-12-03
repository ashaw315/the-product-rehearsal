import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";

export const dynamic = "force-dynamic";

const STEPS = ["1", "2", "3", "4", "5"];

// /essence/busy: how busy a page feels, on a five-step scale. Each press is one
// count in busy-scale, and the page shows the total of presses.
export default async function EssenceBusy() {
  const choices = await tally("busy-scale").then((t) => t.choices ?? {}).catch(() => ({}) as Record<string, number>);
  const total = STEPS.reduce((sum, s) => sum + (choices[s] ?? 0), 0);
  return (
    <Frame element="essence.busy.page">
      <ChoicePress
        element="essence.busy.scale"
        collection="busy-scale"
        question="How busy does this page feel?"
        options={STEPS.map((s) => ({ key: s, label: s }))}
        initial={choices}
      />
      <p data-element="essence.busy.total" className="mono" style={{ margin: "2rem 0 0", color: "var(--era-ink)" }}>
        Presses so far: {total}
      </p>
      <p style={{ marginTop: "1.5rem" }}>
        <Link href="/essence/ink" data-element="essence.busy.back">
          Back to the ink ledger
        </Link>
      </p>
    </Frame>
  );
}
