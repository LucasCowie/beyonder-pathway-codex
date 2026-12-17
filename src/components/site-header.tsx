import { Link } from "@tanstack/react-router";

import { SearchBox } from "@/components/search-box";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 px-4 py-3 md:flex md:gap-6 lg:px-6">
        <Link
          to="/"
          className="min-w-0 truncate rounded-sm font-serif text-2xl font-semibold tracking-wide text-primary"
        >
          Beyonder's Codex
        </Link>
        <nav aria-label="Main" className="md:order-3">
          <Link
            to="/compare"
            className="rounded-sm px-1 py-2 text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline"
            activeProps={{ className: "text-primary underline" }}
          >
            Compare
          </Link>
        </nav>
        <div className="col-span-2 md:order-2 md:ml-auto md:w-80">
          <SearchBox id="header-search" />
        </div>
      </div>
    </header>
  );
}
