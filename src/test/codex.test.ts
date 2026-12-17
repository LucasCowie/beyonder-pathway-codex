import { describe, expect, it } from "vitest";

import { findPathway } from "@/lib/codex";
import { countUnlocked, isReached, parseProgress } from "@/lib/progress";
import { searchCodex } from "@/lib/search";

describe("search", () => {
  it("matches the ability name whatever the letter case", () => {
    const hit = searchCodex("cOgItAtIoN").find((r) => r.ability.name === "Cogitation");
    expect(hit).toMatchObject({ pathway: "Apprentice", sequence: 9, kind: "ability" });
  });

  it("matches text in the description", () => {
    const names = searchCodex("open/close any door").map((r) => r.ability.name);
    expect(names).toContain("Door Opening (Passive)");
  });

  it("matches text in the notes", () => {
    const names = searchCodex("Recover 1% of your max").map((r) => r.ability.name);
    expect(names).toContain("Cogitation");
  });

  it("needs two or more characters", () => {
    expect(searchCodex("a")).toEqual([]);
    expect(searchCodex("  a  ")).toEqual([]);
    expect(searchCodex("do").length).toBeGreaterThan(0);
  });

  it("returns nothing for text that is not in the data", () => {
    expect(searchCodex("zzzqqqxxx")).toEqual([]);
  });
});

describe("progress", () => {
  const apprentice = findPathway("apprentice")!;

  it("treats Sequences below the current number as not reached", () => {
    expect(isReached(9, 5)).toBe(true);
    expect(isReached(5, 5)).toBe(true);
    expect(isReached(4, 5)).toBe(false);
    expect(isReached(0, undefined)).toBe(true);
  });

  it("counts abilities and passives unlocked up to the current Sequence", () => {
    expect(countUnlocked(apprentice, 9)).toEqual({ abilities: 2, passives: 1 });
    expect(countUnlocked(apprentice, 8)).toEqual({ abilities: 3, passives: 1 });
    expect(countUnlocked(apprentice, 0)).toEqual({ abilities: 34, passives: 14 });
  });

  it("reads saved progress and ignores broken values", () => {
    expect(parseProgress('{"Apprentice":5,"Bard":0}')).toEqual({ Apprentice: 5, Bard: 0 });
    expect(parseProgress('{"Apprentice":12,"Bard":"x"}')).toEqual({});
    expect(parseProgress("not json")).toEqual({});
    expect(parseProgress(null)).toEqual({});
  });
});
