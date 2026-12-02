import Link from "next/link";
import { faceOnly } from "@/app/components/craft";
import ReachChoose from "./ReachChoose";

// /reach/choose: a visitor picks one of three fixed choices, and the count for
// it is added to reach-choices.
export default function ReachChoosePage() {
  return (
    <main className="pad">
      <section data-element="reach.choose" style={{ ...faceOnly, maxWidth: "48rem" }}>
        <h1 className="heading" style={{ margin: "0 0 1.5rem" }}>
          Choose one reach
        </h1>
        <ReachChoose />
      </section>
      <p style={{ margin: "2.5rem 0 0" }}>
        <Link href="/reach" data-element="reach.choose.back">
          Back to Give reach
        </Link>
      </p>
    </main>
  );
}
