import Link from "next/link";
import { Scene } from "@/design";
import { PressChoices } from "@/app/components/PressChoices";
import { BEGIN_OPTIONS } from "./options";

// The begin flow: one question, three fixed choices. Each press is counted
// in the feature store; no free text is taken.
export default function Begin() {
  return (
    <main className="pad">
      <Scene className="begin">
        <section data-element="begin.question" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 1.5rem", textAlign: "left" }}>
            What brought you here today?
          </h1>
          <div data-element="begin.choices">
            <PressChoices collection="begin-choices" alsoRecord={["begin-answers"]} options={BEGIN_OPTIONS} />
          </div>
          <p style={{ margin: "2rem 0 0" }}>
            <Link href="/begin/tally" data-element="begin.tally.link" style={{ color: "var(--era-accent)" }}>
              See what other visitors chose
            </Link>
          </p>
          <p style={{ margin: "1rem 0 0" }}>
            <Link href="/" data-element="begin.back" style={{ color: "var(--era-accent)" }}>
              Back to the homepage
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
