import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";

export const dynamic = "force-dynamic";

// /reach/thanks: shown after a first-look choice, with the running count of
// those choices read from the feature store.
export default async function ReachThanks() {
  const total = await tally("first-look").then((t) => t.total).catch(() => 0);
  return (
    <Frame element="reach.thanks.page">
      <p className="prose" data-element="reach.thanks.line" style={{ margin: "0 0 1rem", color: "var(--era-ink)" }}>
        Thank you. Your choice was counted.
      </p>
      <p data-element="reach.thanks.count" className="mono" style={{ margin: "0 0 2rem", color: "var(--era-accent)" }}>
        First-look choices counted so far: {total}
      </p>
      <Link href="/" data-action="main" data-element="reach.thanks.home" style={{ color: "var(--era-accent)" }}>
        Return to the homepage
      </Link>
    </Frame>
  );
}
