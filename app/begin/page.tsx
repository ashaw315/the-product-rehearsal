import Link from "next/link";
import { Scene } from "@/design";
import { PressChoices } from "@/app/components/PressChoices";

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
            <PressChoices
              collection="begin-choices"
              options={[
                { value: "look around", label: "Look around" },
                { value: "read the record", label: "Read the record" },
                { value: "build something", label: "Build something" },
              ]}
            />
          </div>
          <p style={{ margin: "2rem 0 0" }}>
            <Link href="/" data-element="begin.back" style={{ color: "var(--era-accent)" }}>
              Back to the homepage
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
