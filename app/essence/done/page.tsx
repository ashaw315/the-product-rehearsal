import Link from "next/link";
import { Frame } from "@/app/components/Frame";
import { tile } from "@/app/components/styles";

export const dynamic = "force-dynamic";

// /essence/done: the closing confirmation, and one return link to the homepage.
export default function EssenceDone() {
  return (
    <Frame element="essence.done.page">
      <p className="heading" data-element="essence.done.line" style={{ margin: "0 0 1.5rem", color: "var(--era-ink)", fontSize: "clamp(1.4rem, 3vw, 2rem)" }}>
        You have found a next step.
      </p>
      <Link
        href="/"
        data-element="essence.done.home"
        style={{ ...tile, display: "inline-block", color: "var(--era-accent)", transform: "rotate(-1deg)", transformOrigin: "left center" }}
      >
        Return to the homepage
      </Link>
    </Frame>
  );
}
