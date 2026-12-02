import Link from "next/link";
import { readTally } from "@/app/components/store-read";
import { faceOnly } from "@/app/components/craft";
import ReachPress from "./ReachPress";

export const dynamic = "force-dynamic";

// /reach: a visitor gives the product reach with one button. The count is read
// from the store on each render, so the visitor sees the total they joined.
export default async function Reach() {
  const reach = await readTally("reach-presses");

  return (
    <main className="pad">
      <section data-element="reach.page" style={{ ...faceOnly, maxWidth: "48rem" }}>
        <h1 className="heading" style={{ margin: "0 0 1.5rem" }}>
          Give reach
        </h1>
        <ReachPress initial={reach.total} />
        <p style={{ margin: "2rem 0 0" }}>
          <Link href="/reach/choose" data-element="reach.choose-link">
            Choose one reach
          </Link>
        </p>
      </section>
    </main>
  );
}
