import Link from "next/link";
import BeginChoices from "./BeginChoices";

export const dynamic = "force-dynamic";

// The begin flow: one question, three fixed choices, and a way back to the
// homepage. Each choice is a count in the feature store, never free text.
export default function Begin() {
  return (
    <main
      className="pad"
      data-element="begin.page"
      style={{ maxWidth: "36rem", margin: "0 auto", textAlign: "center" }}
    >
      <h1 className="heading" data-element="begin.question" style={{ margin: "0 0 2rem" }}>
        What brought you here today?
      </h1>
      <BeginChoices />
      <p data-element="begin.tally-link" style={{ margin: "2.5rem 0 0" }}>
        <Link href="/begin/tally">See what other visitors chose</Link>
      </p>
      <p data-element="begin.back" style={{ margin: "1rem 0 0" }}>
        <Link href="/">Back to the homepage</Link>
      </p>
    </main>
  );
}
