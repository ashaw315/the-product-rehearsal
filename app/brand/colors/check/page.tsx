import Link from "next/link";
import { faceOnly } from "@/app/components/craft";
import StripeCheck from "./StripeCheck";

// /brand/colors/check: a visitor matches a stripe to its meaning. Each pick is
// counted per stripe, and only the stripe is kept.
export default function StripeCheckPage() {
  return (
    <main className="pad">
      <section data-element="brand.colors.check" style={{ ...faceOnly, maxWidth: "56rem" }}>
        <h1 className="heading" style={{ margin: "0 0 1.5rem" }}>
          Check your reading of the key
        </h1>
        <StripeCheck />
      </section>
      <p style={{ margin: "2.5rem 0 0" }}>
        <Link href="/brand/colors" data-element="brand.colors.check.back">
          Back to the colour and stripe key
        </Link>
      </p>
    </main>
  );
}
