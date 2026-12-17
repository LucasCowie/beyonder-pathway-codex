import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm leading-relaxed text-muted-foreground lg:px-6">
        <p>
          Fan-made and unofficial. Ability text from the LOTMCraft community wiki (CC BY-SA). Not
          affiliated with the author or publisher of Lord of the Mysteries. Your progress is stored
          only in this browser.
        </p>
        <p className="mt-3">
          <Link
            to="/about"
            className="rounded-sm text-foreground underline underline-offset-4 hover:text-primary"
          >
            About
          </Link>
        </p>
      </div>
    </footer>
  );
}
