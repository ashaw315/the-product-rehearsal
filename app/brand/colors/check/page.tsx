import Link from "next/link";
import { Pick } from "../../../components/Pick";
import { readTally } from "../../../components/store-read";

export const dynamic = "force-dynamic";

// The four stripes, each with the meaning it carries in the key.
const STRIPES = [
  { key: "accent", label: "Accent stripe: the highlights" },
  { key: "ink", label: "Ink stripe: the text and rules" },
  { key: "ground", label: "Ground stripe: the page" },
  { key: "second", label: "Second stripe: the planes" },
];

// PM-8-14: the visitor matches one stripe to its meaning. Counts are kept per
// stripe in stripe-check; no free text is kept.
export default async function StripeCheck() {
  const counts = await readTally("stripe-check");
  return (
    <main className="pad" data-element="brand.colors.check.page">
      <section data-element="brand.colors.check" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Match a stripe to its meaning
        </h1>
        <Pick collection="stripe-check" options={STRIPES} initial={counts.choices} label="Choose stripe" />
        <p style={{ margin: 0 }}>
          <Link href="/brand/colors">Back to the colour key</Link>
        </p>
      </section>
    </main>
  );
}
