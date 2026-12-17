import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function SearchBox({ id, size = "sm" }: { id: string; size?: "sm" | "lg" }) {
  const navigate = useNavigate();
  const [value, setValue] = useState("");

  return (
    <form
      role="search"
      action="/search"
      method="get"
      className="relative w-full"
      onSubmit={(e) => {
        e.preventDefault();
        const q = value.trim();
        void navigate({ to: "/search", search: q ? { q } : {} });
      }}
    >
      <label htmlFor={id} className="sr-only">
        Search abilities
      </label>
      <Search
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
          size === "lg" ? "left-4 size-5" : "left-3 size-4",
        )}
      />
      <Input
        id={id}
        name="q"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search abilities"
        autoComplete="off"
        className={cn(
          "bg-background focus-visible:ring-2",
          size === "lg" ? "h-14 pl-12 text-lg md:text-lg" : "h-10 pl-9",
        )}
      />
    </form>
  );
}
