import Link from "next/link";
import { Scene } from "@/design";
import { ChoicePicker } from "@/app/components/ChoicePicker";
import { REACH_CHOICES } from "@/app/reach/choices";

// The one-choice page: the visitor picks one of three fixed choices, and the
// count for it is added to reach-choice.
export default function ReachChoose() {
  return (
    <main className="pad">
      <Scene className="reach-choose">
        <section data-element="reach.choose" style={{ maxWidth: "40rem" }}>
          <h1 className="heading" style={{ margin: "0 0 0.75rem", textAlign: "left" }}>
            Pick one
          </h1>
          <p style={{ margin: "0 0 2rem" }}>Choose the one that fits how you came to reach the product.</p>
          <div data-element="reach.choose.list">
            <ChoicePicker collection="reach-choice" options={REACH_CHOICES} submitLabel="Choose" />
          </div>
          <p style={{ margin: "2.5rem 0 0", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/reach/first" style={{ color: "var(--era-accent)" }}>
              Where you looked first
            </Link>
            <Link href="/reach/quiet" style={{ color: "var(--era-accent)" }}>
              Read in one column
            </Link>
            <Link href="/reach" style={{ color: "var(--era-accent)" }}>
              Back to reach
            </Link>
          </p>
        </section>
      </Scene>
    </main>
  );
}
