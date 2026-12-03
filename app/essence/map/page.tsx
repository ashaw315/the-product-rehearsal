import Link from "next/link";
import { HOME_SECTIONS } from "../../components/home-sections";

// PM-8-33: the homepage's sections in page order, numbered from 1, each with one
// plain line and a link to its place on the page.
export default function ScrollMap() {
  return (
    <main className="pad" data-element="essence.map.page">
      <section data-element="essence.map" style={{ display: "grid", gap: "2rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Scroll map
        </h1>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "1.25rem" }}>
          {HOME_SECTIONS.map((s, i) => (
            <li key={s.anchor} data-element={`essence.map.row.${i + 1}`} style={{ display: "grid", gap: "0.35rem" }}>
              <Link href={`/#${s.anchor}`}>
                {i + 1}. {s.anchor}
              </Link>
              <span>{s.line}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
