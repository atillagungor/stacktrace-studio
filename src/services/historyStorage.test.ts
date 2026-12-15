import { describe, expect, it } from "vitest";
import {
  HISTORY_KEY,
  MAX_ENTRIES,
  MAX_TOTAL_CHARS,
  addEntry,
  clearHistory,
  loadHistory,
  removeEntry,
  type StorageLike,
} from "./historyStorage";

function fakeStorage(opts: { maxChars?: number; throwOnGet?: boolean } = {}): StorageLike & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return {
    data,
    getItem(k) {
      if (opts.throwOnGet) throw new Error("blocked");
      return data.get(k) ?? null;
    },
    setItem(k, v) {
      if (opts.maxChars !== undefined && v.length > opts.maxChars) throw new DOMException("full", "QuotaExceededError");
      data.set(k, v);
    },
    removeItem(k) {
      data.delete(k);
    },
  };
}

const item = (input: string) => ({ input, title: `T ${input}`, technology: "Node.js" as const });

describe("historyStorage", () => {
  it("returns an empty list for an empty or missing storage", () => {
    expect(loadHistory(fakeStorage())).toEqual([]);
    expect(loadHistory(null)).toEqual([]);
  });

  it("adds entries newest first and persists them", () => {
    const s = fakeStorage();
    addEntry(item("a"), s, 1000);
    addEntry(item("b"), s, 2000);
    const list = loadHistory(s);
    expect(list.map((e) => e.input)).toEqual(["b", "a"]);
    expect(list[0]).toMatchObject({ title: "T b", technology: "Node.js", createdAt: 2000 });
  });

  it("does not store the same input twice; it moves to the top", () => {
    const s = fakeStorage();
    addEntry(item("a"), s, 1);
    addEntry(item("b"), s, 2);
    addEntry(item("a"), s, 3);
    expect(loadHistory(s).map((e) => e.input)).toEqual(["a", "b"]);
  });

  it("ignores blank input", () => {
    const s = fakeStorage();
    addEntry(item("   \n"), s);
    expect(loadHistory(s)).toEqual([]);
  });

  it("removes one entry and clears all", () => {
    const s = fakeStorage();
    addEntry(item("a"), s, 1);
    const list = addEntry(item("b"), s, 2);
    const after = removeEntry(list[0].id, s);
    expect(after.map((e) => e.input)).toEqual(["a"]);
    expect(loadHistory(s)).toHaveLength(1);
    clearHistory(s);
    expect(loadHistory(s)).toEqual([]);
    expect(s.data.has(HISTORY_KEY)).toBe(false);
  });

  it("caps the number of entries, dropping the oldest", () => {
    const s = fakeStorage();
    for (let i = 0; i < MAX_ENTRIES + 5; i++) addEntry(item(`e${i}`), s, i + 1);
    const list = loadHistory(s);
    expect(list).toHaveLength(MAX_ENTRIES);
    expect(list[0].input).toBe(`e${MAX_ENTRIES + 4}`);
    expect(list.some((e) => e.input === "e0")).toBe(false);
  });

  it("caps the total stored size", () => {
    const s = fakeStorage();
    const big = "x".repeat(MAX_TOTAL_CHARS / 2 - 10);
    addEntry(item(big + "1"), s, 1);
    addEntry(item(big + "2"), s, 2);
    addEntry(item(big + "3"), s, 3);
    const list = loadHistory(s);
    expect(list.length).toBe(2);
    expect(list[0].input.endsWith("3")).toBe(true);
  });

  it("treats corrupt JSON as empty and recovers on the next save", () => {
    const s = fakeStorage();
    s.data.set(HISTORY_KEY, "{not json");
    expect(loadHistory(s)).toEqual([]);
    addEntry(item("a"), s, 1);
    expect(loadHistory(s)).toHaveLength(1);
  });

  it("ignores data with the wrong version or shape", () => {
    const s = fakeStorage();
    s.data.set(HISTORY_KEY, JSON.stringify({ version: 99, entries: [] }));
    expect(loadHistory(s)).toEqual([]);
    s.data.set(HISTORY_KEY, JSON.stringify([1, 2, 3]));
    expect(loadHistory(s)).toEqual([]);
    s.data.set(HISTORY_KEY, "null");
    expect(loadHistory(s)).toEqual([]);
  });

  it("drops malformed entries but keeps valid ones", () => {
    const s = fakeStorage();
    const good = { id: "1", input: "a", createdAt: 5, title: "t", technology: "Python" };
    s.data.set(HISTORY_KEY, JSON.stringify({ version: 1, entries: [good, { id: 2 }, null, "x"] }));
    expect(loadHistory(s)).toEqual([good]);
  });

  it("survives a storage that throws on read", () => {
    const s = fakeStorage({ throwOnGet: true });
    expect(loadHistory(s)).toEqual([]);
    expect(() => addEntry(item("a"), s)).not.toThrow();
  });

  it("on a quota error keeps the newest entries instead of failing", () => {
    const s = fakeStorage({ maxChars: 400 });
    for (let i = 0; i < 10; i++) addEntry(item("x".repeat(30) + i), s, i + 1);
    const list = loadHistory(s);
    expect(list.length).toBeGreaterThan(0);
    expect(list[0].input.endsWith("9")).toBe(true);
  });

  it("does not throw when nothing fits or storage is unavailable", () => {
    const tiny = fakeStorage({ maxChars: 5 });
    expect(() => addEntry(item("hello"), tiny)).not.toThrow();
    expect(loadHistory(tiny)).toEqual([]);
    expect(addEntry(item("a"), null)).toHaveLength(1);
    expect(() => clearHistory(null)).not.toThrow();
  });
});
