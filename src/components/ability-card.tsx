import type { ReactNode } from "react";

import type { Ability } from "@/lib/codex";
import { cn } from "@/lib/utils";

export function AbilityCard({
  ability,
  kind,
  badges,
  heading: Heading = "h4",
}: {
  ability: Ability;
  kind: "ability" | "passive";
  /** Shown above the name, e.g. pathway and Sequence links in search results. */
  badges?: ReactNode;
  /** Heading level that fits the page outline. */
  heading?: "h2" | "h3" | "h4";
}) {
  return (
    <article className="rounded-md border border-border bg-card p-4">
      {badges ? <div className="mb-3 flex flex-wrap gap-1.5">{badges}</div> : null}
      <div className="flex items-start justify-between gap-3">
        <Heading className="min-w-0 font-serif text-xl font-semibold leading-snug text-primary [overflow-wrap:anywhere]">
          {ability.name}
        </Heading>
        <span
          className={cn(
            "mt-1 shrink-0 rounded-sm border px-1.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-foreground",
            kind === "passive" ? "border-passive bg-passive/20" : "border-primary/60 bg-primary/10",
          )}
        >
          {kind === "passive" ? "Passive" : "Ability"}
        </span>
      </div>
      {ability.desc ? (
        <p className="mt-2 whitespace-pre-line text-[0.9375rem] leading-relaxed text-foreground [overflow-wrap:anywhere]">
          {ability.desc}
        </p>
      ) : null}
      {ability.notes.length > 0 ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground [overflow-wrap:anywhere]">
          {ability.notes.map((note, i) => (
            <li key={i}>{note}</li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
