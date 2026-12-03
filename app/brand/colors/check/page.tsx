import Link from "next/link";
import { Scene } from "@/design";
import { ChoicePicker } from "@/app/components/ChoicePicker";
import { STRIPE_CHOICES, STRIPE_SAMPLES } from "@/app/brand/colors/stripes";

// The key check: the visitor matches a stripe to its meaning by choosing one of
// four. Each choice is a count in colors-stripe-check, and nothing else.
export default function BrandColorsCheck() {
  return (
    <main className="pad">
      <Scene className="brand-colors-check">
        <section data-element="brand.colors.check" style={{ maxWidth: "44rem" }}>
          <h1 className="heading" style={{ margin: "0 0 0.75rem", textAlign: "left" }}>
            Match the stripe
          </h1>
          <p style={{ margin: "0 0 2rem" }}>Which stripe marks what an update has replaced?</p>
          <div data-element="brand.colors.check.samples" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0.75rem", marginBottom: "2rem" }}>
            {STRIPE_SAMPLES.map((s, i) => (
              <div key={s.value} data-stripe={s.value} style={{ display: "grid", gap: "0.4rem" }}>
                <span aria-hidden="true" style={{ height: "3rem", borderRadius: "8px", border: "1px solid var(--era-ink)", background: s.background }} />
                <span className="mono" style={{ color: "var(--era-accent)" }}>
                  {i + 1}
                </span>
              </div>
            ))}
          </div>
          <ChoicePicker collection="colors-stripe-check" options={STRIPE_CHOICES} submitLabel="Choose stripe" />
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/brand/colors" style={{ color: "var(--era-accent)" }}>
              Back to the colour key
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
