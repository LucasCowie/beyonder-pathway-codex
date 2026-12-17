import { createFileRoute, Link } from "@tanstack/react-router";

import { SearchBox } from "@/components/search-box";
import { countEntries, pathways, pathwaySlug } from "@/lib/codex";
import { useProgress } from "@/lib/progress";

const description =
  "A free, unofficial companion for LOTMCraft: look up any ability, see what each Sequence unlocks and browse all pathways.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beyonder's Codex: LOTMCraft pathways and abilities" },
      { name: "description", content: description },
      { property: "og:title", content: "Beyonder's Codex: LOTMCraft pathways and abilities" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const progress = useProgress();
  return (
    <div>
      <section className="mx-auto max-w-2xl py-4 text-center sm:py-10">
        <h1 className="font-serif text-5xl font-semibold tracking-wide text-primary sm:text-6xl">
          Beyonder's Codex
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          An unofficial companion for LOTMCraft. Look up any ability and see what each Sequence
          unlocks, from 9 down to 0.
        </p>
        <div className="mt-6">
          <SearchBox id="home-search" size="lg" />
        </div>
      </section>

      <section aria-labelledby="pathways-heading" className="mt-8">
        <h2
          id="pathways-heading"
          className="border-b border-border pb-2 font-serif text-3xl font-semibold text-foreground"
        >
          Pathways
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pathways.map((p) => {
            const { abilities, passives } = countEntries(p);
            const tracked = progress[p.name];
            return (
              <li key={p.name}>
                <Link
                  to="/pathway/$name"
                  params={{ name: pathwaySlug(p.name) }}
                  className="group flex h-full flex-col rounded-md border border-border bg-card p-5 transition-colors hover:border-primary"
                >
                  <h3 className="font-serif text-2xl font-semibold text-primary group-hover:underline group-hover:underline-offset-4">
                    {p.name}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Main ability themes">
                    {p.main.map((theme) => (
                      <li
                        key={theme}
                        className="rounded-sm border border-border bg-secondary px-2 py-0.5 text-xs text-foreground"
                      >
                        {theme}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 pt-4">
                    <p className="text-sm text-muted-foreground">
                      {abilities + passives === 0
                        ? "Not documented yet"
                        : `${abilities} abilities, ${passives} passives`}
                    </p>
                    {tracked !== undefined ? (
                      <p className="rounded-sm border border-primary/60 bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                        Sequence {tracked}
                      </p>
                    ) : null}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
