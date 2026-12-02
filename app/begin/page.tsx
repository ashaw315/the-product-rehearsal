import BeginChoices from "./BeginChoices";

// The begin flow: one question, what brought you here today, with three fixed
// choices. Each press is counted in the feature store; nothing else is kept.
export default function Begin() {
  return (
    <main className="pad">
      <BeginChoices />
    </main>
  );
}
