import Link from "next/link";
import { getSprintCount } from "@/lib/product-metrics";
import { Frame } from "@/app/components/Frame";
import { rule } from "@/app/components/styles";
import { SUMMARY } from "./summary";

export const dynamic = "force-dynamic";

// /essence/changed: what the latest sprint changed, in a few plain lines, with the
// sprint read from getSprintCount() and one link back to the changelog.
export default async function EssenceChanged() {
  const sprints = await getSprintCount().catch(() => 0);
  return (
    <Frame element="essence.changed.page">
      <h1 className="heading" data-element="essence.changed.heading" style={{ margin: "0 0 1.5rem", color: "var(--era-ink)" }}>
        What changed in Sprint {sprints}
      </h1>
      <ul data-element="essence.changed.lines" style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", borderTop: rule, maxWidth: "40rem" }}>
        {SUMMARY.slice(0, 5).map((line) => (
          <li key={line} data-element="essence.changed.line" style={{ borderBottom: rule, padding: "0.6rem 0", fontSize: "1.1rem", color: "var(--era-ink)" }}>
            {line}
          </li>
        ))}
      </ul>
      <Link href="/changelog" data-element="essence.changed.link" style={{ color: "var(--era-accent)" }}>
        Read the changelog
      </Link>
    </Frame>
  );
}
