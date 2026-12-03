import type { ReactNode } from "react";
import { Reveal, Scene } from "@/design";

// The shell every page of Sprint 7 sits in: one scene, revealed once, on the
// grid, on the era's ground. The page's outermost element carries its id.
export function Frame({ element, children }: { element: string; children: ReactNode }) {
  return (
    <main className="pad" data-element={element} style={{ background: "var(--era-ground)", color: "var(--era-ink)" }}>
      <Scene>
        <Reveal>{children}</Reveal>
      </Scene>
    </main>
  );
}
