import Link from "next/link";
import { tally } from "@/lib/store";
import { Frame } from "@/app/components/Frame";
import { ChoicePress } from "@/app/components/Press";

export const dynamic = "force-dynamic";

const CHOICES = ["look around", "read the record", "build something"];

function label(key: string) {
  return key.charAt(0).toUpperCase() + key.slice(1);
}

// /begin: one question, three fixed choices. Each press is one count.
export default async function Begin() {
  const initial = await tally("begin-choices").then((t) => t.choices ?? {}).catch(() => ({}));
  return (
    <Frame element="begin.page">
      <ChoicePress
        element="begin.question"
        collection="begin-choices"
        question="What brought you here today?"
        options={CHOICES.map((key) => ({ key, label: label(key) }))}
        initial={initial}
      />
      <p style={{ marginTop: "2rem" }}>
        <Link href="/" data-element="begin.back">
          Back to the homepage
        </Link>
      </p>
      <p style={{ marginTop: "1rem" }}>
        <Link href="/begin/tally" data-element="begin.tally.link">
          See what other visitors chose
        </Link>
      </p>
    </Frame>
  );
}
