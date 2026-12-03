import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { CountPress } from "@/app/components/CountPress";

export const dynamic = "force-dynamic";

// /essence/lost: a visitor who feels lost presses one button. Each press is one
// count in essence-lost, and afterwards the page shows the total and a way back.
export default async function EssenceLost() {
  const total = await tally("essence-lost").then((t) => t.total).catch(() => 0);
  return (
    <Frame element="essence.lost.page">
      <p className="prose" style={{ margin: "0 0 1.5rem", maxWidth: "40rem" }}>
        If you feel lost, press the button. It is counted, and it brings you back to the orientation page.
      </p>
      <CountPress
        element="essence.lost.press"
        collection="essence-lost"
        label="I am lost"
        initial={total}
        afterHref="/essence/where"
        afterLabel="Back to where you are"
      />
    </Frame>
  );
}
