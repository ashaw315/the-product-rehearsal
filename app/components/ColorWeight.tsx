import { readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";

export type Palette = { ground: string; ink: string; accent: string; second: string };

const SOURCE = new Set([".ts", ".tsx", ".css"]);

// The text of every source file under a directory, read on the server.
function sourceText(dir: string): string {
  let text = "";
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) text += sourceText(path);
    else if (SOURCE.has(extname(entry.name))) text += readFileSync(path, "utf8");
  }
  return text;
}

// How much of the product uses each colour token and the stripe: the number of
// times each appears in the product's source. Nothing is stored; it is counted.
export function colorUses(root: string): Record<"ground" | "ink" | "accent" | "second" | "stripe", number> {
  const text = sourceText(root);
  const count = (needle: string) => text.split(needle).length - 1;
  return {
    ground: count("--era-ground"),
    ink: count("--era-ink"),
    accent: count("--era-accent"),
    second: count("--era-second"),
    stripe: count("repeating-linear-gradient"),
  };
}

// The weight of colour: each colour and stripe as a band sized by its use, the
// heaviest first, beneath the existing key.
export default function ColorWeight({ palette }: { palette: Palette }) {
  const uses = colorUses(join(process.cwd(), "app"));
  const bands = [
    { name: "ground", uses: uses.ground, background: palette.ground },
    { name: "ink", uses: uses.ink, background: palette.ink },
    { name: "accent", uses: uses.accent, background: palette.accent },
    { name: "second", uses: uses.second, background: palette.second },
    {
      name: "stripe",
      uses: uses.stripe,
      background: `repeating-linear-gradient(-45deg, ${palette.ground} 0 10px, ${palette.second} 10px 20px)`,
    },
  ].sort((a, b) => b.uses - a.uses);
  const largest = Math.max(1, ...bands.map((b) => b.uses));

  return (
    <section
      data-element="brand.colors.weight"
      id="weight-of-color"
      style={{ margin: "3rem 0 0", maxWidth: "36rem", transform: "rotate(-0.4deg)", transformOrigin: "left top" }}
    >
      <h2 className="label" style={{ margin: "0 0 1.25rem", color: "var(--era-ink)" }}>
        Weight of color
      </h2>
      {bands.map((b) => (
        <div key={b.name} data-element={`brand.colors.weight.${b.name}`} style={{ margin: "0 0 1rem" }}>
          <p className="label" style={{ margin: "0 0 0.4rem", color: "var(--era-ink)" }}>
            {b.name}: {b.uses} uses
          </p>
          <div
            style={{
              width: `${Math.round((b.uses / largest) * 1000) / 10}%`,
              height: "1rem",
              background: b.background,
              border: "1px solid var(--era-ink)",
            }}
          />
        </div>
      ))}
      <a href="#weight-of-color" data-element="brand.colors.weight.size">
        Size the key
      </a>
    </section>
  );
}
