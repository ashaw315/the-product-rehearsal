import Link from "next/link";
import { Pick } from "../../components/Pick";
import { readTally } from "../../components/store-read";

export const dynamic = "force-dynamic";

// The four sections a visitor might have looked at first. Each key is kept in
// first-look; the collection holds at most these four.
const SECTIONS = [
  { key: "homepage brand card", label: "The homepage brand card" },
  { key: "reach section", label: "The reach section" },
  { key: "begin flow", label: "The begin flow" },
  { key: "roadmap", label: "The roadmap" },
];

// PM-8-17: the visitor chooses which section they looked at first. A choice is
// counted once, then the visitor is sent to the thanks page.
export default async function FirstLook() {
  const counts = await readTally("first-look");
  return (
    <main className="pad" data-element="reach.first.page">
      <section data-element="reach.first" style={{ display: "grid", gap: "2.5rem", maxWidth: "40rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Where did your eye go first?
        </h1>
        <Pick collection="first-look" options={SECTIONS} initial={counts.choices} label="Choose first look" after="/reach/thanks" />
        <p style={{ margin: 0 }}>
          <Link href="/reach/choose">Back to the choice</Link>
        </p>
        <p style={{ margin: 0 }}>
          <Link href="/reach/rank">Most used first</Link>
        </p>
      </section>
    </main>
  );
}
