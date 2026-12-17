import { createFileRoute, Link } from "@tanstack/react-router";

import { findPathway, pathways, pathwaySlug, spiritualityFor, type Pathway } from "@/lib/codex";

const SEQUENCE_NUMBERS = [9, 8, 7, 6, 5, 4, 3, 2, 1, 0];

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
      {
        name: "description",
        content:
          "Compare two LOTMCraft pathways side by side: Sequence names, spirituality and abilities.",
      },
      { property: "og:title", content: "Compare pathways | Beyonder's Codex" },
      {
        property: "og:description",
        content:
          "Compare two LOTMCraft pathways side by side: Sequence names, spirituality and abilities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComparePage,
});

function ComparePage() {
  const { a, b } = Route.useSearch();
  const navigate = Route.useNavigate();
  const first = a ? findPathway(a) : undefined;
  const second = b ? findPathway(b) : undefined;

  function choose(side: "a" | "b", slug: string) {
    void navigate({
      to: ".",
      replace: true,
      search: (prev) => {
        const next = { ...prev };
        if (slug) next[side] = slug;
        else delete next[side];
        return next;
      },
    });
  }

  return (
    <div>
      <h1 className="font-serif text-4xl font-semibold text-foreground">Compare pathways</h1>
      <p className="mt-2 text-muted-foreground">
        Pick two pathways to see them side by side, Sequence by Sequence.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <PathwayPicker
          id="compare-a"
          label="First pathway"
          value={first}
          onChange={(slug) => choose("a", slug)}
        />
        <PathwayPicker
          id="compare-b"
          label="Second pathway"
          value={second}
          onChange={(slug) => choose("b", slug)}
        />
      </div>

      {first || second ? (
        <table className="mt-8 w-full table-fixed border-collapse text-sm">
          <caption className="sr-only">
            Sequence name, spirituality and ability names for each Sequence from 9 to 0
          </caption>
          <colgroup>
            <col className="w-11 sm:w-24" />
            <col />
            <col />
          </colgroup>
          <thead>
            <tr className="border-b border-border bg-card">
              <th scope="col" className="px-1 py-3 text-center align-bottom sm:px-3 sm:text-left">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <span aria-hidden="true" className="sm:hidden">
                    Seq
                  </span>
                  <span className="sr-only sm:not-sr-only">Sequence</span>
                </span>
              </th>
              <ColumnHeading pathway={first} />
              <ColumnHeading pathway={second} />
            </tr>
          </thead>
          <tbody>
            {SEQUENCE_NUMBERS.map((n) => (
              <tr key={n} className="border-b border-border">
                <th
                  scope="row"
                  className="px-1 py-3 text-center align-top text-base font-semibold text-primary sm:px-3 sm:text-left"
                >
                  {n}
                </th>
                <SequenceCell pathway={first} n={n} />
                <SequenceCell pathway={second} n={n} />
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </div>
  );
}

function PathwayPicker({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: Pathway | undefined;
  onChange: (slug: string) => void;
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <label htmlFor={id} className="block font-serif text-xl font-semibold">
        {label}
      </label>
      <select
        id={id}
        value={value ? pathwaySlug(value.name) : ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground"
      >
        <option value="">Choose a pathway</option>
        {pathways.map((p) => (
          <option key={p.name} value={pathwaySlug(p.name)}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
}

function ColumnHeading({ pathway }: { pathway: Pathway | undefined }) {
  return (
    <th scope="col" className="px-2 py-3 text-left align-bottom [overflow-wrap:anywhere] sm:px-3">
      {pathway ? (
        <Link
          to="/pathway/$name"
          params={{ name: pathwaySlug(pathway.name) }}
          className="rounded-sm font-serif text-xl font-semibold text-primary underline-offset-4 hover:underline sm:text-2xl"
        >
          {pathway.name}
        </Link>
      ) : (
        <span className="text-sm font-normal text-muted-foreground">No pathway chosen</span>
      )}
    </th>
  );
}

function SequenceCell({ pathway, n }: { pathway: Pathway | undefined; n: number }) {
  const cellClass = "px-2 py-3 align-top [overflow-wrap:anywhere] sm:px-3";
  if (!pathway) return <td className={cellClass} />;

  const sequence = pathway.sequences.find((s) => s.n === n);
  const spirituality = spiritualityFor(pathway, n);
  const documented =
    sequence !== undefined && sequence.abilities.length + sequence.passives.length > 0;

  return (
    <td className={cellClass}>
      {sequence ? (
        <p className="font-serif text-lg font-semibold leading-snug text-foreground">
          {sequence.name}
        </p>
      ) : null}
      {spirituality ? (
        <p className="mt-0.5 text-xs text-muted-foreground">
          Spirituality <span className="font-medium text-foreground">{spirituality}</span>
        </p>
      ) : null}
      {!documented ? (
        <p className="mt-2 italic text-muted-foreground">Not documented yet</p>
      ) : sequence.abilities.length === 0 ? (
        <p className="mt-2 text-muted-foreground">No abilities, passives only</p>
      ) : (
        <ul className="mt-2 list-disc space-y-1 pl-4 leading-snug text-foreground marker:text-muted-foreground">
          {sequence.abilities.map((ability, i) => (
            <li key={`${ability.name}-${i}`}>{ability.name}</li>
          ))}
        </ul>
      )}
    </td>
  );
}
