import Link from "next/link";
import { Reveal, Scene } from "@/design";
import BeginChoices from "./BeginChoices";

// /begin: one question, what brought you here today, with three fixed answers.
// Each press is counted in begin-choices; no words are kept.
export default function Begin() {
  return (
    <main className="pad">
      <Scene>
        <Reveal>
          <div
            data-element="begin.question"
            style={{ borderLeft: "0.5rem solid var(--era-accent)", paddingLeft: "var(--space)" }}
          >
            <h1 className="declarative">What brought you here today?</h1>
          </div>
        </Reveal>
        <Reveal>
          <div style={{ maxWidth: "40rem", marginTop: "var(--space)" }}>
            <BeginChoices />
          </div>
        </Reveal>
        <Reveal>
          <div data-element="begin.back" style={{ marginTop: "var(--space)" }}>
            <Link href="/" className="label">
              Back to the homepage
            </Link>
          </div>
        </Reveal>
      </Scene>
    </main>
  );
}
