import Link from "next/link";
import { Choose, type Option } from "../../components/Choose";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// A five-step scale, from 1 (quiet) to 5 (busy). Each key is kept in busy-scale.
const STEPS: Option[] = ["1", "2", "3", "4", "5"].map((n) => ({ key: n, label: n }));

// PM-8-23: the visitor rates how busy the page feels. Each press adds one count.
export default async function BusyScale() {
  const counts = await readTally("busy-scale");
  return (
    <main className="pad" data-element="essence.busy.page">
      <section data-element="essence.busy" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          How busy does this page feel?
        </h1>
        <Choose collection="busy-scale" options={STEPS} initial={counts.choices} row />
        <p className="mono" style={{ margin: 0 }}>
          Presses so far: {counts.total}
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/essence/ink">Back to the ink ledger</Link>
        </p>
      </section>
    </main>
  );
}
