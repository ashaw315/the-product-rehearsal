import Link from "next/link";
import { faceOnly } from "@/app/components/craft";
import BeginChoices from "./BeginChoices";

// /begin: one question, three fixed choices. The question is the first thing
// a visitor reads, so it takes the largest step of the era's scale.
export default function Begin() {
  return (
    <main className="pad">
      <section data-element="begin.question" style={{ ...faceOnly, maxWidth: "64rem" }}>
        <h1 className="declarative" style={{ margin: "0 0 1.5rem" }}>
          What brought you here today?
        </h1>
        <BeginChoices />
      </section>
      <p data-element="begin.back" style={{ margin: "2.5rem 0 0" }}>
        <Link href="/">Back to the homepage</Link>
      </p>
    </main>
  );
}
