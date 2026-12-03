import Link from "next/link";
import ChoiceForm from "@/app/components/ChoiceForm";

// The reach choice: the visitor picks one of three fixed choices, and the count
// for that choice is added to the reach-choices collection.
export default function ReachChoose() {
  return (
    <main className="pad" data-element="reach.choose.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="reach.choose.heading" style={{ margin: "0 0 2rem" }}>
        Choose one
      </h1>
      <div style={{ maxWidth: "28rem" }}>
        <ChoiceForm
          element="reach.choose.form"
          collection="reach-choices"
          submitLabel="Choose"
          alwaysPressable
          options={[
            { value: "visit", label: "Visit" },
            { value: "read", label: "Read" },
            { value: "build", label: "Build" },
          ]}
        />
      </div>
      <p data-element="reach.choose.first-link" style={{ margin: "2rem 0 0" }}>
        <Link href="/reach/first">Where did you look first?</Link>
      </p>
    </main>
  );
}
