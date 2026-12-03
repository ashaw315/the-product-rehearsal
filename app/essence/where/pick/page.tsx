import Link from "next/link";
import { Frame } from "@/app/components/Frame";
import { PickChoose } from "@/app/components/PickChoose";

export const dynamic = "force-dynamic";

// The four things a reader came to do. The choice is counted in essence-pick.
const OPTIONS = [
  { key: "read the record", label: "Read the record" },
  { key: "try the flow", label: "Try the flow" },
  { key: "see what changed", label: "See what changed" },
  { key: "look at the roadmap", label: "Look at the roadmap" },
];

// /essence/where/pick: pick the one thing you came for. Choose counts it and
// moves the reader to the next step.
export default function EssenceWherePick() {
  return (
    <Frame element="essence.where.pick.page">
      <PickChoose
        element="essence.where.pick.choice"
        collection="essence-pick"
        question="Pick the one thing you came for"
        options={OPTIONS}
        after="/essence/next"
      />
      <p style={{ marginTop: "2rem" }}>
        <Link href="/essence/where" data-element="essence.where.pick.back">
          Back to where you are
        </Link>
      </p>
    </Frame>
  );
}
