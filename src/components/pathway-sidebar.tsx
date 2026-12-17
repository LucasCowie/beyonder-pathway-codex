import { Link, useLocation } from "@tanstack/react-router";

import { pathways, pathwaySlug } from "@/lib/codex";

/** Desktop-only pathway list. On the home page the card grid already is the list. */
export function PathwaySidebar() {
  const pathname = useLocation({ select: (l) => l.pathname });
  if (pathname === "/") return null;

  return (
    <aside className="hidden w-52 shrink-0 lg:block">
      <nav aria-label="Pathways" className="sticky top-6">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Pathways
        </h2>
        <ul className="space-y-0.5 border-l border-border">
          {pathways.map((p) => (
            <li key={p.name}>
              <Link
                to="/pathway/$name"
                params={{ name: pathwaySlug(p.name) }}
                className="-ml-px block border-l border-transparent py-1.5 pl-4 font-serif text-lg text-foreground hover:border-primary hover:text-primary"
                activeProps={{ className: "border-primary text-primary", "aria-current": "page" }}
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
