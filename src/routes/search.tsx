import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";

import { AbilityCard } from "@/components/ability-card";
import { pathwaySlug } from "@/lib/codex";
import { MIN_QUERY_LENGTH, searchCodex } from "@/lib/search";

const EXAMPLES = ["lightning", "teleport", "dream"];

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    if (typeof q === "string" && q.trim()) return { q };
    if (typeof q === "number") return { q: String(q) };
    return {};
  },
  head: () => ({
    meta: [
      { title: "Search | Beyonder's Codex" },
      { name: "description", content: "Search every LOTMCraft ability across all pathways." },
      { property: "og:title", content: "Search | Beyonder's Codex" },
      {
        property: "og:description",
        content: "Search every LOTMCraft ability across all pathways.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
});

const badgeClass =
  "rounded-sm border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-foreground underline-offset-4 hover:border-primary hover:text-primary hover:underline";

function SearchPage() {
  const { q } = Route.useSearch();
  const query = (q ?? "").trim();
  const results = useMemo(() => searchCodex(query), [query]);
  const tooShort = query.length < MIN_QUERY_LENGTH;

  return (
    <div>
      <h1 className="font-serif text-4xl font-semibold text-foreground">Search</h1>

      <p className="mt-2 text-muted-foreground" role="status">
        {query === "" ? (
          "Type two or more characters in the search box to look up an ability."
        ) : tooShort ? (
          "Type two or more characters to search."
        ) : (
          <>
            <span className="font-medium text-foreground">
              {results.length} {results.length === 1 ? "result" : "results"}
            </span>{" "}
            for "{query}"
          </>
        )}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 max-w-xl rounded-md border border-dashed border-border bg-card p-5">
          {!tooShort ? (
            <p className="text-foreground">No ability or passive contains "{query}".</p>
          ) : null}
          <p className={tooShort ? "text-muted-foreground" : "mt-2 text-muted-foreground"}>
            Try one of these searches:
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {EXAMPLES.map((example) => (
              <li key={example}>
                <Link
                  to="/search"
                  search={{ q: example }}
                  className="inline-block rounded-sm border border-primary/60 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary hover:underline hover:underline-offset-4"
                >
                  {example}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3 xl:grid-cols-2">
          {results.map((r, i) => (
            <li key={`${r.pathway}-${r.sequence}-${r.kind}-${i}`}>
              <AbilityCard
                ability={r.ability}
                kind={r.kind}
                heading="h2"
                badges={
                  <>
                    <Link
                      to="/pathway/$name"
                      params={{ name: pathwaySlug(r.pathway) }}
                      className={badgeClass}
                    >
                      {r.pathway}
                    </Link>
                    <Link
                      to="/pathway/$name"
                      params={{ name: pathwaySlug(r.pathway) }}
                      hash={`seq-${r.sequence}`}
                      className={badgeClass}
                    >
                      Sequence {r.sequence}
                    </Link>
                  </>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
