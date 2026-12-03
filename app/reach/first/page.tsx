import Link from "next/link";
import { Scene } from "@/design";
import { ChoicePicker } from "@/app/components/ChoicePicker";
import { FIRST_LOOK_CHOICES } from "@/app/reach/first-look";

// The first look page: the visitor says which section they looked at first.
// The choice is counted in first-look, then the visitor is sent to the thanks page.
export default function FirstLook() {
  return (
    <main className="pad">
      <Scene className="reach-first">
        <section data-element="reach.first" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 0.75rem", textAlign: "left" }}>
            Where did you look first?
          </h1>
          <p style={{ margin: "0 0 2rem" }}>Pick the section your eye went to on arriving.</p>
          <div data-element="reach.first.choices">
            <ChoicePicker collection="first-look" options={FIRST_LOOK_CHOICES} submitLabel="Choose first look" next="/reach/thanks" />
          </div>
          <p style={{ margin: "2.5rem 0 0" }}>
            <Link href="/reach/choose" style={{ color: "var(--era-accent)" }}>
              Back to the one choice
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
