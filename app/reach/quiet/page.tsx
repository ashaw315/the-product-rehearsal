import Link from "next/link";
import { tally } from "@/lib/store";
import { ChoicePress } from "@/app/components/Press";
import { Frame } from "@/app/components/Frame";

export const dynamic = "force-dynamic";

// /reach/quiet: the homepage's plain reading, in one column, with no block and no
// shadow. The reader chooses to keep reading or to go back; each press is one count.
export default async function ReachQuiet() {
  const initial = await tally("quiet-choice").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="reach.quiet.page">
      <div data-element="reach.quiet.reading" style={{ maxWidth: "64ch", margin: "0 0 3rem" }}>
        <p className="prose" style={{ margin: "0 0 1rem" }}>
          The box opens one question: what brought you here today.
        </p>
        <p className="prose" style={{ margin: "0 0 1rem" }}>
          Press Begin to answer it with one of three choices.
        </p>
        <p className="prose" style={{ margin: 0 }}>
          Each choice is counted as a total, and nothing you type is kept.
        </p>
      </div>
      <ChoicePress
        element="reach.quiet.choice"
        collection="quiet-choice"
        question="Keep reading, or go back?"
        options={[
          { key: "keep reading", label: "Keep reading" },
          { key: "go back", label: "Go back" },
        ]}
        initial={initial}
      />
      <p style={{ marginTop: "2rem" }}>
        <Link href="/reach/choose" data-element="reach.quiet.back" style={{ color: "var(--era-accent)" }}>
          Back to the one-choice page
        </Link>
      </p>
    </Frame>
  );
}
