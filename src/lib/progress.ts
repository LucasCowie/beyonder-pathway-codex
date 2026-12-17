import { useSyncExternalStore } from "react";

import type { Pathway } from "@/lib/codex";

/** Saved in this browser only, as { [pathwayName]: sequenceNumber }. */
export const PROGRESS_KEY = "codex.progress";

export type Progress = Record<string, number>;

const EMPTY: Progress = {};

export function parseProgress(raw: string | null): Progress {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return EMPTY;
    const out: Progress = {};
    for (const [name, n] of Object.entries(value)) {
      if (typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= 9) out[name] = n;
    }
    return out;
  } catch {
    return EMPTY;
  }
}

/** A Sequence is reached when its number is the current one or higher (9 is the start). */
export function isReached(sequenceNumber: number, current: number | undefined): boolean {
  return current === undefined || sequenceNumber >= current;
}

export function countUnlocked(
  pathway: Pathway,
  current: number,
): { abilities: number; passives: number } {
  let abilities = 0;
  let passives = 0;
  for (const s of pathway.sequences) {
    if (!isReached(s.n, current)) continue;
    abilities += s.abilities.length;
    passives += s.passives.length;
  }
  return { abilities, passives };
}

// --- browser store -------------------------------------------------------------------------

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined;
let cached: Progress = EMPTY;
let storageFailed = false;

function read(): Progress {
  if (storageFailed) return cached;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PROGRESS_KEY);
  } catch {
    storageFailed = true;
    return cached;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cached = parseProgress(raw);
  }
  return cached;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Pass null to stop tracking a pathway. */
export function setProgress(pathwayName: string, sequence: number | null): void {
  const next: Progress = { ...read() };
  if (sequence === null) delete next[pathwayName];
  else next[pathwayName] = sequence;
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(PROGRESS_KEY, raw);
  } catch {
    // Storage blocked: keep the choice for this visit only.
    storageFailed = true;
  }
  cachedRaw = raw;
  cached = next;
  listeners.forEach((l) => l());
}

/** Empty on the server and during hydration, then the saved progress. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
