import Link from "next/link";

// PM-8-31: a closing page. One sentence that the visitor has found a next step,
// and one link back to the homepage.
export default function Done() {
  return (
    <main className="pad" data-element="essence.done.page">
      <section data-element="essence.done" style={{ display: "grid", gap: "2.5rem", maxWidth: "36rem" }}>
        <p style={{ margin: 0 }}>You have found a next step.</p>
        <p style={{ margin: 0 }}>
          <Link href="/">Back to the homepage</Link>
        </p>
      </section>
    </main>
  );
}
