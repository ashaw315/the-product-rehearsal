import Link from "next/link";
import { Choose, type Option } from "../../components/Choose";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// The three homepage elements, in the order a reader meets them.
const ELEMENTS = [
  { key: "heading", label: "Heading: the line" },
  { key: "box", label: "Box: the plain reading" },
  { key: "foundation card", label: "Foundation card: the record's start" },
];

// The same three, as the one question's choices. Each key is kept in brand-order-first.
const OPTIONS: Option[] = [
  { key: "heading", label: "The heading" },
  { key: "box", label: "The box" },
  { key: "foundation card", label: "The foundation card" },
];

// PM-8-21: the homepage's three elements in reading order, and one question
// about which the visitor read first.
export default async function BrandOrder() {
  const counts = await readTally("brand-order-first");
  return (
    <main className="pad" data-element="brand.order.page">
      <section data-element="brand.order.elements" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Reading order
        </h1>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.5rem" }}>
          {ELEMENTS.map((el, i) => (
            <li key={el.key} data-element={`brand.order.step.${i + 1}`}>
              <span className="label">
                {i + 1}. {el.label}
              </span>
            </li>
          ))}
        </ol>
      </section>
      <section data-element="brand.order.question" style={{ display: "grid", gap: "1.5rem", maxWidth: "40rem", marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: 0, fontSize: "1.4rem" }}>
          Which did you read first?
        </h2>
        <Choose collection="brand-order-first" options={OPTIONS} initial={counts.choices} />
      </section>
      <nav style={{ display: "flex", gap: "2rem", marginTop: "3rem" }}>
        <Link href="/">Back to the homepage</Link>
        <Link href="/brand/shadow">Next: the shadow key</Link>
      </nav>
    </main>
  );
}
