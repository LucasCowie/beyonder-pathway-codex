import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import { AbilityCard } from "@/components/ability-card";
import {
  findPathway,
  orderedSequences,
  spiritualityFor,
  type Pathway,
  type Sequence,
} from "@/lib/codex";
import { countUnlocked, isReached, setProgress, useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/pathway/$name")({
  // Only the name crosses the wire; the page reads the bundled data itself.
  loader: ({ params }) => {
    const pathway = findPathway(params.name);
    if (!pathway) throw notFound();
    return { name: pathway.name };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Pathway not found | Beyonder's Codex" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.name} Pathway | Beyonder's Codex`;
    const description = `Every Sequence of the ${loaderData.name} pathway in LOTMCraft, from 9 to 0, with passives, abilities and notes.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PathwayPage,
  notFoundComponent: PathwayNotFound,
  errorComponent: PathwayError,
});

function PathwayNotFound() {
  const { name } = Route.useParams();
  return (
    <div className="max-w-xl py-10">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Pathway not found</h1>
      <p className="mt-3 text-muted-foreground">
        There is no pathway called "{name}" in the Codex.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-sm text-primary underline underline-offset-4"
      >
        See all pathways
      </Link>
    </div>
  );
}

function PathwayError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="max-w-xl py-10">
      <h1 className="font-serif text-4xl font-semibold text-foreground">
        This pathway didn't load
      </h1>
      <button
        type="button"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
        className="mt-6 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
      >
        Try again
      </button>
    </div>
  );
}

function PathwayPage() {
  const { name } = Route.useLoaderData();
  const pathway = findPathway(name);
  if (!pathway) return null;
  const sequences = orderedSequences(pathway);
  const current = useProgress()[pathway.name];
  const unlocked = current === undefined ? undefined : countUnlocked(pathway, current);

  return (
    <article>
      <Link
        to="/"
        className="mb-4 inline-block rounded-sm text-sm text-muted-foreground underline underline-offset-4 hover:text-primary lg:hidden"
      >
        All pathways
      </Link>

      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Pathway
        </p>
        <h1 className="mt-1 font-serif text-5xl font-semibold tracking-wide text-primary">
          {pathway.name}
        </h1>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Main ability themes">
          {pathway.main.map((theme) => (
            <li
              key={theme}
              className="rounded-sm border border-border bg-secondary px-2 py-0.5 text-sm text-foreground"
            >
              {theme}
            </li>
          ))}
        </ul>
      </header>

      <div
        data-testid="my-progress"
        className="mt-6 rounded-md border border-border bg-card p-4 sm:flex sm:items-center sm:gap-4"
      >
        <label htmlFor="my-progress" className="block shrink-0 font-serif text-xl font-semibold">
          My progress
        </label>
        <select
          id="my-progress"
          value={current === undefined ? "" : String(current)}
          onChange={(e) =>
            setProgress(pathway.name, e.target.value === "" ? null : Number(e.target.value))
          }
          className="mt-2 h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 text-base text-foreground sm:mt-0 sm:w-auto sm:max-w-xs"
        >
          <option value="">Not on this pathway</option>
          {sequences.map((s) => (
            <option key={s.n} value={s.n}>
              Sequence {s.n}: {s.name}
            </option>
          ))}
        </select>
        <p className="mt-3 text-sm text-muted-foreground sm:mt-0" aria-live="polite">
          {unlocked ? (
            <>
              Unlocked:{" "}
              <span className="font-medium text-foreground">
                {unlocked.abilities} {unlocked.abilities === 1 ? "ability" : "abilities"},{" "}
                {unlocked.passives} {unlocked.passives === 1 ? "passive" : "passives"}
              </span>
            </>
          ) : (
            "Pick your Sequence to see what you have unlocked."
          )}
        </p>
      </div>

      <nav
        aria-label="Jump to Sequence"
        className="sticky top-0 z-10 -mx-4 mt-6 border-y border-border bg-background px-4 py-2 lg:mx-0 lg:px-0"
      >
        <ul className="flex gap-1">
          {sequences.map((s) => (
            <li key={s.n} className="flex-1">
              <a
                href={`#seq-${s.n}`}
                aria-label={`Sequence ${s.n}: ${s.name}`}
                className="flex h-9 items-center justify-center rounded-sm border border-border bg-card text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                {s.n}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-8 space-y-12">
        {sequences.map((s) => (
          <SequenceSection
            key={s.n}
            pathway={pathway}
            sequence={s}
            reached={isReached(s.n, current)}
          />
        ))}
      </div>
    </article>
  );
}

function SequenceSection({
  pathway,
  sequence,
  reached,
}: {
  pathway: Pathway;
  sequence: Sequence;
  reached: boolean;
}) {
  const spirituality = spiritualityFor(pathway, sequence.n);
  const empty = sequence.passives.length === 0 && sequence.abilities.length === 0;
  const headingId = `seq-${sequence.n}-heading`;

  return (
    <section
      id={`seq-${sequence.n}`}
      aria-labelledby={headingId}
      data-reached={reached}
      className={cn(
        "scroll-mt-16 transition-opacity",
        // Dimmed until reached; full strength again while read or focused.
        !reached && "opacity-50 focus-within:opacity-100 hover:opacity-100",
      )}
    >
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-border pb-3">
        <h2 id={headingId} className="min-w-0">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Sequence {sequence.n}
            {reached ? null : " (not reached yet)"}
          </span>
          <span className="mt-0.5 block font-serif text-3xl font-semibold text-foreground">
            {sequence.name}
          </span>
        </h2>
        {spirituality ? (
          <p className="text-sm text-muted-foreground">
            Spirituality <span className="font-medium text-foreground">{spirituality}</span>
          </p>
        ) : null}
      </div>

      {empty ? (
        <p className="mt-4 rounded-md border border-dashed border-border px-4 py-5 text-sm italic text-muted-foreground">
          Not documented yet
        </p>
      ) : (
        <div className="mt-5 space-y-6">
          {sequence.passives.length > 0 ? (
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Passives
              </h3>
              <div className="grid gap-3 xl:grid-cols-2">
                {sequence.passives.map((a, i) => (
                  <AbilityCard key={`${a.name}-${i}`} ability={a} kind="passive" />
                ))}
              </div>
            </div>
          ) : null}
          {sequence.abilities.length > 0 ? (
            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Abilities
              </h3>
              <div className="grid gap-3 xl:grid-cols-2">
                {sequence.abilities.map((a, i) => (
                  <AbilityCard key={`${a.name}-${i}`} ability={a} kind="ability" />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}
    </section>
  );
}
