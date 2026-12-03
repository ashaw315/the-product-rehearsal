import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";

export const dynamic = "force-dynamic";

// The four stripes of the key. A visitor matches the meaning to a stripe; each
// choice is counted per stripe and nothing else is kept.
const STRIPES = [
  { key: "striped bar", label: "Striped bar" },
  { key: "solid patch", label: "Solid patch" },
  { key: "hatched band", label: "Hatched band" },
  { key: "hairline rule", label: "Hairline rule" },
];

// /brand/colors/check: which stripe marks the work a sprint replaced?
export default async function BrandColorsCheck() {
  const initial = await tally("stripe-check").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="brand.colors.check.page">
      <ChoicePress
        element="brand.colors.check.choice"
        collection="stripe-check"
        question="Which stripe marks the work a sprint replaced?"
        options={STRIPES}
        initial={initial}
      />
    </Frame>
  );
}
