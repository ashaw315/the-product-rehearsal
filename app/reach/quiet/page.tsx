import Link from "next/link";
import { Scene } from "@/design";
import { PressChoices } from "@/app/components/PressChoices";

// The homepage's plain reading, set in one column with no block and no shadow,
// for a reader who wants one column. Keep reading or Go back is counted in
// quiet-choice, which holds only those two keys.
const READING = [
  "The box above is the product’s foundation, stated in one line.",
  "Press the button to begin, and answer one question.",
  "Nothing you type is stored; only counts are kept.",
];

export default function QuietReading() {
  return (
    <main className="pad">
      <Scene className="reach-quiet">
        <section data-element="reach.quiet" style={{ maxWidth: "36rem" }}>
          <div data-element="reach.quiet.text" style={{ borderTop: "1px solid var(--era-ink)", paddingTop: "1.25rem" }}>
            {READING.map((line) => (
              <p key={line} style={{ margin: "0 0 0.75rem", fontWeight: 400 }}>
                {line}
              </p>
            ))}
          </div>
          <div data-element="reach.quiet.choice" style={{ margin: "2rem 0 0" }}>
            <PressChoices
              collection="quiet-choice"
              options={[
                { value: "keep reading", label: "Keep reading" },
                { value: "go back", label: "Go back" },
              ]}
            />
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
