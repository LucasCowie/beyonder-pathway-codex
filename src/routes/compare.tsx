import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";

function readParam(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

export const Route = createFileRoute("/compare")({
  validateSearch: (search: Record<string, unknown>): { a?: string; b?: string } => {
    const a = readParam(search["a"]);
    const b = readParam(search["b"]);
    return { ...(a ? { a } : {}), ...(b ? { b } : {}) };
  },
  head: () => ({
    meta: [
      { title: "Compare pathways | Beyonder's Codex" },
      { name: "description", content: "Compare two LOTMCraft pathways side by side." },
      { property: "og:title", content: "Compare pathways | Beyonder's Codex" },
      { property: "og:description", content: "Compare two LOTMCraft pathways side by side." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComparePage,
});

function ComparePage() {
  return (
    <PlaceholderPage title="Compare pathways">
      <p>The side-by-side comparison is not built yet.</p>
    </PlaceholderPage>
  );
}
