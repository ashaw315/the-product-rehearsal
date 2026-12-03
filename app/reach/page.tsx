import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { CountPress } from "@/app/components/CountPress";

export const dynamic = "force-dynamic";

// /reach: one button gives the product reach. Each press adds one count to the
// reach-presses collection, and the page shows the total given so far.
export default async function Reach() {
  const total = await tally("reach-presses").then((t) => t.total).catch(() => 0);
  return (
    <Frame element="reach.page">
      <CountPress element="reach.give" collection="reach-presses" label="Give reach" initial={total} large />
      <p className="prose" data-element="reach.note" style={{ marginTop: "1.5rem" }}>
        This count is the total reach given so far.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/reach/choose" data-element="reach.choose-link">
          Choose the one thing you came for
        </Link>
      </p>
      <p style={{ marginTop: "1rem" }}>
        <Link href="/reach/sizes" data-element="reach.sizes-link">
          See reach by page
        </Link>
      </p>
    </Frame>
  );
}
