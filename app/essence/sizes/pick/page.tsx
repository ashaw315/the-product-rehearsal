import Link from "next/link";
import { Frame } from "@/app/components/Frame";
import { PickChoose } from "@/app/components/PickChoose";
import { rule } from "@/app/components/styles";

export const dynamic = "force-dynamic";

// The heading at its three size steps, largest first. The reader picks the
// smallest they can read comfortably.
const SIZES = [
  { key: "large", label: "Large", step: "clamp(2.5rem, 6vw, 4rem)" },
  { key: "medium", label: "Medium", step: "clamp(1.8rem, 4vw, 2.6rem)" },
  { key: "small", label: "Small", step: "clamp(1.4rem, 3vw, 2.25rem)" },
];

// /essence/sizes/pick: which is the smallest heading size you can read
// comfortably? Choose counts the answer in essence-size.
export default function EssenceSizesPick() {
  return (
    <Frame element="essence.sizes.pick.page">
      <ol data-element="essence.sizes.pick.samples" style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", borderTop: rule, maxWidth: "48rem" }}>
        {SIZES.map((s) => (
          <li key={s.key} data-element="essence.sizes.pick.sample" style={{ borderBottom: rule, padding: "0.75rem 0", color: "var(--era-ink)" }}>
            <span className="label" style={{ color: "var(--era-ink)", marginRight: "1rem" }}>
              {s.label} step
            </span>
            <span className="heading" style={{ fontSize: s.step }}>
              The product is built in public
            </span>
          </li>
        ))}
      </ol>
      <PickChoose
        element="essence.sizes.pick.choice"
        collection="essence-size"
        question="Which is the smallest you can read comfortably?"
        options={SIZES.map((s) => ({ key: s.key, label: s.label }))}
      />
      <p style={{ marginTop: "2rem" }}>
        <Link href="/essence/sizes/steps" data-element="essence.sizes.pick.steps" style={{ color: "var(--era-accent)" }}>
          See the three size steps
        </Link>
      </p>
    </Frame>
  );
}
