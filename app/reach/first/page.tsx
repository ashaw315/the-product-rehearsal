import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";

export const dynamic = "force-dynamic";

// The four sections a visitor's eye can land on first. The fixed list is the
// first-look collection's choices; each choice is one count.
const SECTIONS = [
  { key: "homepage brand card", label: "Homepage brand card" },
  { key: "reach section", label: "Reach section" },
  { key: "begin flow", label: "Begin flow" },
  { key: "roadmap", label: "Roadmap" },
];

// /reach/first: which section did your eye land on first? A choice counts, then
// the visitor is sent to the thanks page.
export default async function ReachFirst() {
  const initial = await tally("first-look").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="reach.first.page">
      <ChoicePress
        element="reach.first.choice"
        collection="first-look"
        question="Choose first look: where did your eye land?"
        options={SECTIONS}
        initial={initial}
        after="/reach/thanks"
      />
    </Frame>
  );
}
