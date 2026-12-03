import Link from "next/link";
import { getAllMetrics } from "@/lib/product-metrics";
import { Frame } from "@/app/components/Frame";
import { rule } from "@/app/components/styles";
import { Bars } from "@/app/components/Bars";
import { HOME_ELEMENTS } from "./ledger";

export const dynamic = "force-dynamic";

// /essence/ink: what the product is made of. Each homepage element, once, with
// its ink and its type size, as a hairline-ruled ledger.
export default async function EssenceInk() {
  const metrics = await getAllMetrics().catch(() => null);
  return (
    <Frame element="essence.ink.page">
      <h1 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)" }}>
        Ink and sizes
      </h1>
      <p className="prose" style={{ margin: "0 0 2rem" }}>
        Every element of the homepage, with the ink it carries and the type size it is set in
        {metrics ? `, read at sprint ${metrics.sprintCount}` : ""}.
      </p>
      <table
        data-element="essence.ink.ledger"
        style={{ width: "100%", borderCollapse: "collapse", borderTop: rule, fontSize: "1.05rem" }}
      >
        <thead>
          <tr style={{ background: "var(--era-second)", color: "var(--era-ink)" }}>
            <th scope="col" className="label" style={{ textAlign: "left", padding: "0.6rem 0.75rem" }}>
              No.
            </th>
            <th scope="col" className="label" style={{ textAlign: "left", padding: "0.6rem 0.75rem" }}>
              Element
            </th>
            <th scope="col" className="label" style={{ textAlign: "left", padding: "0.6rem 0.75rem" }}>
              Ink
            </th>
            <th scope="col" className="label" style={{ textAlign: "left", padding: "0.6rem 0.75rem" }}>
              Type size
            </th>
          </tr>
        </thead>
        <tbody>
          {HOME_ELEMENTS.map((e, i) => (
            <tr key={e.element} data-element="essence.ink.ledger.row" style={{ borderBottom: rule, color: "var(--era-ink)" }}>
              <td className="mono" style={{ padding: "0.6rem 0.75rem", color: "var(--era-accent)" }}>
                {String(i + 1).padStart(2, "0")}
              </td>
              <td style={{ padding: "0.6rem 0.75rem" }}>
                {e.label} <span className="mono">({e.element})</span>
              </td>
              <td className="mono" style={{ padding: "0.6rem 0.75rem" }}>
                {e.ink.toFixed(3)}
              </td>
              <td className="mono" style={{ padding: "0.6rem 0.75rem" }}>
                {e.size}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <section id="ink-weight" data-element="essence.ink.weight" style={{ marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}>
          Ink weight
        </h2>
        <div style={{ maxWidth: "70%", marginBottom: "1.5rem" }}>
          <Bars
            element="essence.ink.weight.rows"
            rows={[...HOME_ELEMENTS]
              .sort((a, b) => b.ink - a.ink)
              .map((e) => ({ key: e.element, label: e.label, value: Math.round(e.ink * 1000) }))}
          />
        </div>
        <p>
          <a href="#ink-weight" data-action="main" data-element="essence.ink.weight.read" style={{ color: "var(--era-accent)" }}>
            Read ink weight
          </a>
        </p>
      </section>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/essence/sizes" data-element="essence.ink.sizes-link">
          Type and weight
        </Link>
      </p>
      <p style={{ marginTop: "1rem" }}>
        <Link href="/essence/busy" data-element="essence.ink.busy-link">
          How busy does this page feel?
        </Link>
      </p>
      <p style={{ marginTop: "1rem" }}>
        <Link href="/" data-element="essence.ink.back">
          Back to the homepage
        </Link>
      </p>
    </Frame>
  );
}
