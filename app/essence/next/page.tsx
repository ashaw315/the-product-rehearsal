import Link from "next/link";
import { Frame } from "@/app/components/Frame";
import { button } from "@/app/components/styles";
import { nextStep } from "./nextStep";

export const dynamic = "force-dynamic";

// /essence/next: after a choice, exactly one link, to the route that matches it.
// With no choice made, the one link goes back to /essence/where.
export default async function EssenceNext({ searchParams }: { searchParams: Promise<{ choice?: string }> }) {
  const { choice } = await searchParams;
  const step = nextStep(choice);
  return (
    <Frame element="essence.next.page">
      <div
        data-element="essence.next.step"
        style={{ background: "var(--era-second)", padding: "2.5rem", maxWidth: "36rem", margin: "0 0 2rem" }}
      >
        <Link href={step.href} data-action="main" data-element="essence.next.link" style={{ ...button, fontSize: "1.1rem" }}>
          {step.label}
        </Link>
      </div>
    </Frame>
  );
}
