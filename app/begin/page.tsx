import Link from "next/link";
import BeginChoices from "@/app/components/BeginChoices";

// The begin flow: one question, three fixed choices, and a press that counts.
export default function Begin() {
  return (
    <main className="pad" data-element="begin.page" style={{ textAlign: "center", padding: "6rem 1rem" }}>
      <h1 data-element="begin.question" className="heading" style={{ color: "var(--era-ink)", margin: "0 0 2.5rem" }}>
        What brought you here today?
      </h1>
      <div data-element="begin.flow" style={{ maxWidth: "32rem", margin: "0 auto" }}>
        <BeginChoices />
      </div>
      <p data-element="begin.links" style={{ margin: "2.5rem 0 0" }}>
        <Link href="/begin/tally" data-element="begin.tally-link">
          See what other visitors chose
        </Link>
        {" · "}
        <Link href="/" data-element="begin.home-link">
          Back to the homepage
        </Link>
      </p>
    </main>
  );
}
