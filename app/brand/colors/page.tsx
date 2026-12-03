import Link from "next/link";
import { getSprintCount } from "@/lib/product-metrics";
import { eraForSprint } from "@/design";
import { Frame } from "@/app/components/Frame";
import { rule } from "@/app/components/styles";
import { Bars } from "@/app/components/Bars";
import { SwatchCopy } from "./SwatchCopy";

export const dynamic = "force-dynamic";

// How much of the product each color and stripe carries, as a share of the page.
// Set by hand from the design book: the ground is most of every page, the ink
// and second tone carry the text and the planes, the accent the controls.
const USE = [
  { name: "ground", share: 46 },
  { name: "ink", share: 26 },
  { name: "second", share: 14 },
  { name: "accent", share: 9 },
  { name: "striped bar", share: 3 },
  { name: "solid patch", share: 2 },
  { name: "hatched band", share: 1 },
];

// The stripes and blocks the product uses, with what each one means.
const STRIPES = [
  {
    name: "Striped bar",
    rhythm: "Thin diagonal stripes, evenly spaced: the record of work a sprint replaced, kept visible.",
  },
  {
    name: "Solid patch",
    rhythm: "A flat, opaque block laid over the work it changes, rotated no more than three degrees.",
  },
  {
    name: "Hatched band",
    rhythm: "Wide stripes in the previous era's colors, marking a surface that has been superseded.",
  },
];

async function currentSprint(): Promise<number> {
  try {
    return await getSprintCount();
  } catch {
    return 0;
  }
}

// /brand/colors: every palette token the product uses, with its value and a
// copy action, and a key to the stripes. The values are the current era's.
export default async function BrandColors() {
  const era = eraForSprint(await currentSprint());
  const tokens = [
    { name: "ground", cssVar: "--era-ground", value: era.palette.ground },
    { name: "ink", cssVar: "--era-ink", value: era.palette.ink },
    { name: "accent", cssVar: "--era-accent", value: era.palette.accent },
    { name: "second", cssVar: "--era-second", value: era.palette.second },
  ];

  return (
    <Frame element="brand.colors.page">
      <h1 className="heading" style={{ margin: "0 0 2rem", color: "var(--era-ink)" }}>
        Color and stripe key
      </h1>
      <ul
        data-element="brand.colors.palette"
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 3rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(11rem, 1fr))",
          gap: "1.5rem",
        }}
      >
        {tokens.map((t) => (
          <li key={t.name} data-element="brand.colors.swatch">
            <div
              style={{
                width: "100%",
                aspectRatio: "1",
                borderRadius: "8px",
                background: `var(${t.cssVar})`,
                border: rule,
              }}
            />
            <p
              className="label"
              data-element="brand.colors.swatch.name"
              style={{ margin: "0.6rem 0 0.2rem", fontSize: "0.95rem", color: "var(--era-ink)" }}
            >
              {t.name}
            </p>
            <p
              className="mono"
              data-element="brand.colors.swatch.value"
              style={{ margin: 0, fontSize: "1.1rem", color: "var(--era-ink)" }}
            >
              {t.value}
            </p>
            <SwatchCopy value={t.value} />
          </li>
        ))}
      </ul>
      <section data-element="brand.colors.stripes">
        <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}>
          Stripes
        </h2>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, borderTop: rule }}>
          {STRIPES.map((s) => (
            <li key={s.name} data-element="brand.colors.stripe" style={{ borderBottom: rule, padding: "0.75rem 0" }}>
              <p className="label" style={{ margin: "0 0 0.25rem", color: "var(--era-accent)" }}>
                {s.name}
              </p>
              <p className="prose" style={{ margin: 0 }}>
                {s.rhythm}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section id="weight-of-color" data-element="brand.colors.weight" style={{ marginTop: "3rem" }}>
        <h2 className="heading" style={{ margin: "0 0 1rem", color: "var(--era-ink)", fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}>
          Weight of color
        </h2>
        <div style={{ maxWidth: "70%", marginBottom: "1.5rem" }}>
          <Bars
            element="brand.colors.weight.rows"
            rows={[...USE].sort((a, b) => b.share - a.share).map((u) => ({ key: u.name, label: u.name, value: u.share }))}
          />
        </div>
        <a href="#weight-of-color" data-action="main" data-element="brand.colors.weight.size" style={{ color: "var(--era-accent)" }}>
          Size the key
        </a>
      </section>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/brand/colors/check" data-element="brand.colors.check-link" style={{ color: "var(--era-accent)" }}>
          Match the stripes to their meaning
        </Link>
      </p>
    </Frame>
  );
}
