import raw from "@/data/codex-data.json";

export type Ability = { name: string; desc: string; notes: string[] };
export type Sequence = { n: number; name: string; passives: Ability[]; abilities: Ability[] };
export type Pathway = {
  name: string;
  source: string;
  main: string[];
  /** Key is the Sequence number as a string. */
  spirituality: Record<string, string>;
  sequences: Sequence[];
};

/** The only content source: every name, description and note comes from this file unchanged. */
export const pathways = raw as unknown as Pathway[];

export function pathwaySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Accepts the slug ("corpse-collector") or the plain name ("Corpse Collector"). */
export function findPathway(param: string): Pathway | undefined {
  const wanted = pathwaySlug(param);
  return pathways.find((p) => pathwaySlug(p.name) === wanted);
}

/** Sequences from 9 (weakest) down to 0 (strongest). */
export function orderedSequences(pathway: Pathway): Sequence[] {
  return [...pathway.sequences].sort((a, b) => b.n - a.n);
}

export function spiritualityFor(pathway: Pathway, n: number): string | undefined {
  const value = pathway.spirituality[String(n)];
  return value && value.trim() ? value : undefined;
}

export function countEntries(pathway: Pathway): { abilities: number; passives: number } {
  let abilities = 0;
  let passives = 0;
  for (const s of pathway.sequences) {
    abilities += s.abilities.length;
    passives += s.passives.length;
  }
  return { abilities, passives };
}
