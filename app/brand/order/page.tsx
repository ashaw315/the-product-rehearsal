import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";
import { rule } from "@/app/components/styles";

export const dynamic = "force-dynamic";

// The three homepage elements, in the order a reader meets them.
const ELEMENTS = [
  { key: "heading", label: "The heading", note: "The line at the top of the homepage." },
  { key: "box", label: "The box", note: "The Begin box, with its one question." },
  { key: "foundation card", label: "The foundation card", note: "The card that marks the start of the record." },
];

// /brand/order: the homepage's three elements in reading order, and which one
// the reader met first. Each press is one count in brand-order-first.
export default async function BrandOrder() {
  const initial = await tally("brand-order-first").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="brand.order.page">
      <ol data-element="brand.order.elements" style={{ listStyle: "none", padding: 0, margin: "0 0 3rem", maxWidth: "40rem" }}>
        {ELEMENTS.map((e, i) => (
          <li key={e.key} data-element="brand.order.card" style={{ borderTop: rule, borderBottom: rule, padding: "0.9rem 0", color: "var(--era-ink)" }}>
            <span className="mono" style={{ color: "var(--era-accent)", marginRight: "0.75rem" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="label" style={{ color: "var(--era-ink)" }}>
              {e.label}
            </span>
            <p className="prose" style={{ margin: "0.35rem 0 0" }}>
              {e.note}
            </p>
          </li>
        ))}
      </ol>
      <ChoicePress
        element="brand.order.question"
        collection="brand-order-first"
        question="Which did you read first?"
        options={ELEMENTS.map((e) => ({ key: e.key, label: e.label }))}
        initial={initial}
      />
      <p style={{ marginTop: "2rem", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <Link href="/" data-element="brand.order.back">
          Back to the homepage
        </Link>
        <Link href="/brand/shadow" data-element="brand.order.forward" style={{ color: "var(--era-accent)" }}>
          Next: the shadow and block key
        </Link>
      </p>
    </Frame>
  );
}
