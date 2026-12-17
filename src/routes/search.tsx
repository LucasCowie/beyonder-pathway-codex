import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";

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
      { property: "og:description", content: "Search every LOTMCraft ability across all pathways." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  return (
    <PlaceholderPage title="Search">
      <p>Search across all pathways is not built yet.</p>
      {q ? (
        <p className="mt-2">
          You searched for <span className="text-foreground">"{q}"</span>.
        </p>
      ) : null}
    </PlaceholderPage>
  );
}
