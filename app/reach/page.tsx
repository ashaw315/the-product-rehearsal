import { tally } from "@/lib/store";
import ReachButton from "./ReachButton";

// The reach page: one button, which gives the product one more unit of reach.
// The current count is read from the feature store when the page is served.
export const dynamic = "force-dynamic";

export default async function Reach() {
  let count: number | null = null;
  try {
    count = (await tally("reach-presses")).total;
  } catch {
    count = null;
  }

  return (
    <main className="pad">
      <section data-element="reach.page" style={{ paddingTop: "14vh", paddingBottom: "12vh" }}>
        <h1
          className="heading"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.1, margin: "0 0 2.5rem", textAlign: "left" }}
        >
          Give the product reach
        </h1>
        <ReachButton initial={count} />
      </section>
    </main>
  );
}
