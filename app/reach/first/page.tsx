import ChoiceForm from "@/app/components/ChoiceForm";

// The first look: the visitor chooses the section of the product their eye landed
// on first. Each choice adds one count to the first-look collection.
export default function ReachFirst() {
  return (
    <main className="pad" data-element="reach.first.page" style={{ padding: "4rem 1rem", textAlign: "left" }}>
      <h1 className="heading" data-element="reach.first.heading" style={{ margin: "0 0 2rem" }}>
        Where did you look first?
      </h1>
      <div style={{ maxWidth: "32rem" }}>
        <ChoiceForm
          element="reach.first.form"
          collection="first-look"
          submitLabel="Choose first look"
          alwaysPressable
          rowStyle={{ padding: "1.75rem 0" }}
          options={[
            { value: "homepage brand card", label: "Homepage brand card" },
            { value: "reach section", label: "Reach section" },
            { value: "begin flow", label: "Begin flow" },
            { value: "roadmap", label: "Roadmap" },
          ]}
        />
      </div>
    </main>
  );
}
