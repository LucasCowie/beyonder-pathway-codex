import { orderedSequences, pathways, type Ability } from "@/lib/codex";

export type SearchResult = {
  pathway: string;
  sequence: number;
  kind: "ability" | "passive";
  ability: Ability;
};

/** Shortest text a search accepts. */
export const MIN_QUERY_LENGTH = 2;

type Entry = SearchResult & { haystack: string };

// Built once: every ability and passive, in pathway order then Sequence 9 down to 0.
const entries: Entry[] = pathways.flatMap((p) =>
  orderedSequences(p).flatMap((s) => [
    ...s.passives.map((a) => toEntry(p.name, s.n, "passive", a)),
    ...s.abilities.map((a) => toEntry(p.name, s.n, "ability", a)),
  ]),
);

function toEntry(pathway: string, sequence: number, kind: Entry["kind"], ability: Ability): Entry {
  return {
    pathway,
    sequence,
    kind,
    ability,
    haystack: [ability.name, ability.desc, ...ability.notes].join("\n").toLowerCase(),
  };
}

/** Case-insensitive match on ability name, description and notes. */
export function searchCodex(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (q.length < MIN_QUERY_LENGTH) return [];
  return entries.filter((e) => e.haystack.includes(q));
}
