import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";

export const dynamic = "force-dynamic";

const CHOICES = ["read the record", "try the flow", "look at the roadmap"];

function label(key: string) {
  return key.charAt(0).toUpperCase() + key.slice(1);
}

// /reach/choose: the visitor picks one of three fixed choices. The choice is
// counted in reach-choice; nothing else is kept.
export default async function ReachChoose() {
  const initial = await tally("reach-choice").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="reach.choose.page">
      <ChoicePress
        element="reach.choose.choice"
        collection="reach-choice"
        question="Which one did you come for?"
        options={CHOICES.map((key) => ({ key, label: label(key) }))}
        initial={initial}
      />
    </Frame>
  );
}
