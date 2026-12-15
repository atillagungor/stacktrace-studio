import { describe, expect, it } from "vitest";
import { en } from "../../../i18n/en";
import { tr } from "../../../i18n/tr";
import { analyze } from "../analyze";
import { PATTERNS } from "../patterns";
import { TR_TEXTS } from "./engine";

const placeholders = (s: string) => [...s.matchAll(/\{\d+\}/g)].map((m) => m[0]).sort();
const all = (t: { summary: string; possibleCauses: string[]; solutions: string[]; prevention: string[] }) =>
  [t.summary, ...t.possibleCauses, ...t.solutions, ...t.prevention];

describe("Turkish pattern texts", () => {
  it("covers every pattern and has no orphan translations", () => {
    expect(Object.keys(TR_TEXTS).sort()).toEqual(PATTERNS.map((p) => p.id).sort());
  });

  it.each(PATTERNS.map((p) => [p.id, p] as const))("%s mirrors the English structure", (id, p) => {
    const t = TR_TEXTS[id];
    expect(t.possibleCauses).toHaveLength(p.possibleCauses.length);
    expect(t.solutions).toHaveLength(p.solutions.length);
    expect(t.prevention).toHaveLength(p.prevention.length);
    // Same placeholders in the same slots, otherwise the Turkish text would show wrong values.
    expect(placeholders(t.summary)).toEqual(placeholders(p.summary));
    t.possibleCauses.forEach((s, i) => expect(placeholders(s)).toEqual(placeholders(p.possibleCauses[i])));
    t.solutions.forEach((s, i) => expect(placeholders(s)).toEqual(placeholders(p.solutions[i])));
    t.prevention.forEach((s, i) => expect(placeholders(s)).toEqual(placeholders(p.prevention[i])));
    for (const s of [t.title, t.category, ...all(t)]) expect(s.trim().length).toBeGreaterThan(0);
  });

  it.each(PATTERNS.map((p) => [p.id, p] as const))("%s analyzes in Turkish without leftovers", (id, p) => {
    const r = analyze(p.sample, "tr");
    expect(r.matchedPatternId).toBe(id);
    expect(r.title).toBe(TR_TEXTS[id].title);
    for (const s of [r.summary, ...r.possibleCauses, ...r.solutions, ...r.prevention]) {
      expect(s).not.toMatch(/\{\d+\}/);
    }
  });

  it("fills captured values into Turkish text", () => {
    const r = analyze("ModuleNotFoundError: No module named 'flask'", "tr");
    expect(r.summary).toContain("'flask'");
    expect(r.solutions.join(" ")).toContain("pip install flask");
  });

  it("handles the Safari-style null access message", () => {
    const r = analyze("TypeError: undefined is not an object (evaluating 'user.profile.name')");
    expect(r.matchedPatternId).toBe("js-cannot-read-properties");
    expect(r.summary).toContain("'name'");
    expect(r.summary).toContain("undefined");
  });
});

describe("UI dictionaries", () => {
  it("have the same keys and the same placeholders", () => {
    expect(Object.keys(tr).sort()).toEqual(Object.keys(en).sort());
    for (const k of Object.keys(en) as (keyof typeof en)[]) {
      const names = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
      expect(names(tr[k]), k).toEqual(names(en[k]));
    }
  });
});
