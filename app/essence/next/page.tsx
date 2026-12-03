import Link from "next/link";
import { nextStep } from "../../components/next-step";
import { buttonStyle } from "../../components/ui";

export const dynamic = "force-dynamic";

// PM-8-30: after a choice, exactly one link to the route that matches it. The
// choice arrives as the choice parameter from /essence/where/pick.
export default async function NextStep({ searchParams }: { searchParams: Promise<{ choice?: string | string[] }> }) {
  const { choice } = await searchParams;
  const step = nextStep(typeof choice === "string" ? choice : undefined);
  return (
    <main className="pad" data-element="essence.next.page">
      <section data-element="essence.next" style={{ display: "grid", gap: "2rem", maxWidth: "36rem" }}>
        <h1 className="heading" style={{ margin: 0 }}>
          Your next step
        </h1>
        <p style={{ margin: 0 }}>
          <Link href={step.href} data-action="main" style={buttonStyle}>
            {step.label}
          </Link>
        </p>
      </section>
    </main>
  );
}
