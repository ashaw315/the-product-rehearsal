import Link from "next/link";
import { Frame } from "@/app/components/Frame";
import { rule } from "@/app/components/styles";
import { HOME_SECTIONS } from "./sections";

// /essence/map: the homepage's sections in the order they appear, numbered, each
// linking to its place on the homepage.
export default function EssenceMap() {
  return (
    <Frame element="essence.map.page">
      <ol data-element="essence.map.list" style={{ listStyle: "none", padding: 0, margin: 0, borderTop: rule, maxWidth: "44rem" }}>
        {HOME_SECTIONS.map((s, i) => (
          <li key={s.anchor} data-element="essence.map.row" style={{ display: "flex", gap: "1rem", padding: "0.75rem 0", borderBottom: "1px solid var(--era-second)" }}>
            <span className="mono" data-element="essence.map.number" style={{ color: "var(--era-accent)", minWidth: "2ch" }}>
              {i + 1}
            </span>
            <Link href={`/#${s.anchor}`} style={{ color: "var(--era-ink)" }}>
              {s.text}
            </Link>
          </li>
        ))}
      </ol>
    </Frame>
  );
}
