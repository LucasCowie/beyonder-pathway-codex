import { createFileRoute, Link } from "@tanstack/react-router";

import { pathways } from "@/lib/codex";

const description =
  "Beyonder's Codex is a free, unofficial fan companion for LOTMCraft. Ability text comes from the LOTMCraft community wiki under CC BY-SA.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Beyonder's Codex" },
      { name: "description", content: description },
      { property: "og:title", content: "About | Beyonder's Codex" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const linkClass = "rounded-sm text-primary underline underline-offset-4 hover:text-foreground";

function AboutPage() {
  return (
    <article className="max-w-2xl leading-relaxed">
      <h1 className="font-serif text-4xl font-semibold text-foreground">About</h1>

      <h2 className="mt-8 font-serif text-2xl font-semibold text-foreground">What this is</h2>
      <p className="mt-2 text-foreground">
        Beyonder's Codex is a free companion for LOTMCraft, a Minecraft mod based on the novel Lord
        of the Mysteries. In the mod you pick a pathway and advance from Sequence 9 to Sequence 0,
        unlocking abilities at each Sequence.
      </p>
      <p className="mt-3 text-foreground">
        The Codex lets you{" "}
        <Link to="/" className={linkClass}>
          browse every pathway
        </Link>
        , search all abilities at once,{" "}
        <Link to="/compare" className={linkClass}>
          compare two pathways
        </Link>{" "}
        and mark the Sequence you have reached. Your progress is stored only in this browser.
      </p>

      <h2 className="mt-8 font-serif text-2xl font-semibold text-foreground">
        Data source and licence
      </h2>
      <p className="mt-2 text-foreground">
        All ability text comes from the LOTMCraft community wiki and is used under the Creative
        Commons Attribution-ShareAlike licence (CC BY-SA). The text is shown as it appears on the
        wiki. These are the wiki pages it was taken from:
      </p>
      <ul className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
        {pathways.map((p) => (
          <li key={p.name}>
            <a href={p.source} rel="noreferrer" className={linkClass}>
              {p.name} Pathway
            </a>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 font-serif text-2xl font-semibold text-foreground">
        Unofficial fan project
      </h2>
      <p className="mt-2 text-foreground">
        This is a fan-made, unofficial project. It is not affiliated with the author or publisher of
        Lord of the Mysteries.
      </p>
    </article>
  );
}
