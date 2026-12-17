import { createFileRoute } from "@tanstack/react-router";

import { PlaceholderPage } from "@/components/placeholder-page";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Beyonder's Codex" },
      { name: "description", content: "What Beyonder's Codex is and where its data comes from." },
      { property: "og:title", content: "About | Beyonder's Codex" },
      {
        property: "og:description",
        content: "What Beyonder's Codex is and where its data comes from.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PlaceholderPage title="About">
      <p>This page is not written yet.</p>
    </PlaceholderPage>
  );
}
