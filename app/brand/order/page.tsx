import Link from "next/link";
import { Scene } from "@/design";
import { PressChoices } from "@/app/components/PressChoices";

// The homepage's three elements, in the order a reader meets them, and the one
// question about which the visitor read first. Each press is one count in
// brand-order-first, which holds only these three keys.
const ORDER = [
  { value: "heading", label: "Heading" },
  { value: "box", label: "Box" },
  { value: "foundation card", label: "Foundation card" },
];

export default function BrandOrder() {
  return (
    <main className="pad">
      <Scene className="brand-order">
        <section data-element="brand.order" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 2rem", textAlign: "left" }}>
            Reading order
          </h1>
          <ol style={{ listStyle: "none", padding: 0, margin: "0 0 2.5rem" }}>
            {ORDER.map((o, i) => (
              <li
                key={o.value}
                data-element={`brand.order.${o.value.replace(/ /g, "-")}`}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2.5rem 1fr",
                  gap: "0.75rem",
                  padding: "0.9rem 0",
                  borderTop: "1px solid var(--era-ink)",
                  borderBottom: i === ORDER.length - 1 ? "1px solid var(--era-ink)" : "none",
                }}
              >
                <span aria-hidden="true" style={{ color: "var(--era-accent)" }}>
                  {i + 1}
                </span>
                <span>{o.label}</span>
              </li>
            ))}
          </ol>
          <h2 className="label" style={{ margin: "0 0 1rem" }}>
            Which did you read first?
          </h2>
          <div data-element="brand.order.question">
            <PressChoices collection="brand-order-first" options={ORDER} />
          </div>
          <p style={{ margin: "2.5rem 0 0", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "var(--era-accent)" }}>
              Back to the homepage
            </Link>
            <Link href="/brand/shadow" style={{ color: "var(--era-accent)" }}>
              Shadow and block key
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
