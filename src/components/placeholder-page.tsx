import type { ReactNode } from "react";

export function PlaceholderPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <h1 className="font-serif text-4xl font-semibold text-foreground">{title}</h1>
      <div className="mt-4 rounded-md border border-dashed border-border bg-card p-5 leading-relaxed text-muted-foreground">
        {children}
      </div>
    </div>
  );
}
