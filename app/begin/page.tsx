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
          {/* The rows span the content column and start at the heading's text indent. */}
          <div style={{ marginLeft: "calc(0.5rem + var(--space))", marginTop: "calc(var(--space) / 2)" }}>
            <BeginChoices />
          </div>
        </Reveal>
        <Reveal>
          <div data-element="begin.back" style={{ marginTop: "calc(var(--space) / 2)" }}>
            <Link href="/" className="label">
              Back to the homepage
            </Link>
          </div>
        </Reveal>
      </Scene>
    </main>
  );
}
