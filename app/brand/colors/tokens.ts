import { eraForSprint, eraVars } from "@/design";

// The colour tokens in use this sprint: every --era-* variable whose value is a colour.
export function colorTokens(sprint: number): { name: string; value: string }[] {
  const vars = eraVars(eraForSprint(sprint));
  return Object.entries(vars)
    .filter(([, value]) => value.startsWith("#"))
    .map(([name, value]) => ({ name: name.replace(/^--/, ""), value }));
}
