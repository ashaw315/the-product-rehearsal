import { BRAND_ERAS } from "./statements";
import { wordChanges } from "./compare";

// What changed between each era and the one before it. Computed here from the
// three statements; nothing is stored.
export default function EraChanges() {
  const pairs = BRAND_ERAS.slice(1).map((era, i) => ({
    key: era.name,
    title: `${era.name}, from ${BRAND_ERAS[i].name}`,
    ...wordChanges(BRAND_ERAS[i].statement, era.statement),
  }));

  return (
    <section data-element="brand.eras.changes" style={{ margin: "0 0 3rem" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "1.1rem" }}>
        <thead>
          <tr>
            <th scope="col" style={{ textAlign: "left", padding: "0.5rem 0" }}>
              Added
            </th>
            <th scope="col" style={{ textAlign: "left", padding: "0.5rem 0" }}>
              Removed
            </th>
          </tr>
        </thead>
        <tbody>
          {pairs.map((pair) => (
            <tr key={pair.key} data-element={`brand.eras.changes.${pair.key.toLowerCase().replace(/\s+/g, "-")}`}>
              <td colSpan={2} style={{ padding: "1rem 0 0.25rem", borderTop: "var(--rule)" }}>
                {pair.title}
              </td>
            </tr>
          ))}
          {pairs.map((pair) => (
            <tr key={`${pair.key}-words`} style={{ borderBottom: "var(--rule)" }}>
              <td style={{ padding: "0.5rem 1rem 0.75rem 0", verticalAlign: "top" }}>
                {pair.added.length ? (
                  <span style={{ color: "var(--era-accent)" }}>{pair.added.join(", ")}</span>
                ) : (
                  "None"
                )}
              </td>
              <td style={{ padding: "0.5rem 0 0.75rem", verticalAlign: "top" }}>
                {pair.removed.length ? pair.removed.join(", ") : "None"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
