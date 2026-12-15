// History persistence (LocalStorage). Stores the ORIGINAL input only; analyses are re-run on open,
// so they follow the current language. Never throws: storage can be missing, full or corrupt.
import type { Technology } from "../types/analysis";

export const HISTORY_KEY = "sts.history.v1";
export const HISTORY_VERSION = 1;
/** Max number of entries kept. Oldest are dropped first. */
export const MAX_ENTRIES = 50;
/** Max total characters of stored input (~1 MB in UTF-16 would be well under the usual 5 MB quota). */
export const MAX_TOTAL_CHARS = 400_000;

export interface HistoryEntry {
  id: string;
  /** Original pasted text. */
  input: string;
  /** Epoch milliseconds. */
  createdAt: number;
  /** Title snapshot at save time (language of that moment). */
  title: string;
  technology: Technology;
}

/** The subset of the Web Storage API this service needs (lets tests pass a fake). */
export type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function defaultStorage(): StorageLike | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null; // accessing localStorage can throw (blocked cookies)
  }
}

function isEntry(v: unknown): v is HistoryEntry {
  if (typeof v !== "object" || v === null) return false;
  const e = v as Record<string, unknown>;
  return (
    typeof e.id === "string" &&
    typeof e.input === "string" &&
    typeof e.createdAt === "number" &&
    Number.isFinite(e.createdAt) &&
    typeof e.title === "string" &&
    typeof e.technology === "string"
  );
}

/** Reads the history, newest first. Corrupt or foreign data yields an empty list. */
export function loadHistory(storage: StorageLike | null = defaultStorage()): HistoryEntry[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return [];
    const obj = data as { version?: unknown; entries?: unknown };
    if (obj.version !== HISTORY_VERSION || !Array.isArray(obj.entries)) return [];
    return obj.entries.filter(isEntry).sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

/** Applies the entry-count and total-size caps, dropping the oldest first. Input must be newest first. */
export function applyCaps(entries: HistoryEntry[]): HistoryEntry[] {
  const kept: HistoryEntry[] = [];
  let total = 0;
  for (const e of entries) {
    if (kept.length >= MAX_ENTRIES) break;
    if (total + e.input.length > MAX_TOTAL_CHARS) break;
    kept.push(e);
    total += e.input.length;
  }
  return kept;
}

/** Writes the list. On a quota error, drops the oldest entries and retries. Returns false if nothing could be saved. */
function write(entries: HistoryEntry[], storage: StorageLike): boolean {
  let list = entries;
  while (true) {
    try {
      storage.setItem(HISTORY_KEY, JSON.stringify({ version: HISTORY_VERSION, entries: list }));
      return true;
    } catch {
      if (list.length === 0) return false;
      list = list.slice(0, Math.floor(list.length / 2)); // keep the newest half
    }
  }
}

function newId(now: number): string {
  return `${now.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Adds an analysis to the history. The same input is not stored twice: the old entry is replaced and moves to the top.
 * Returns the updated list (newest first). If saving fails, the in-memory list is still returned.
 */
export function addEntry(
  item: { input: string; title: string; technology: Technology },
  storage: StorageLike | null = defaultStorage(),
  now: number = Date.now(),
): HistoryEntry[] {
  if (item.input.trim().length === 0) return storage ? loadHistory(storage) : [];
  const current = storage ? loadHistory(storage) : [];
  const entry: HistoryEntry = { id: newId(now), createdAt: now, ...item };
  const next = applyCaps([entry, ...current.filter((e) => e.input !== item.input)]);
  if (storage) write(next, storage);
  return next;
}

export function removeEntry(id: string, storage: StorageLike | null = defaultStorage()): HistoryEntry[] {
  if (!storage) return [];
  const next = loadHistory(storage).filter((e) => e.id !== id);
  write(next, storage);
  return next;
}

export function clearHistory(storage: StorageLike | null = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(HISTORY_KEY);
  } catch {
    // Nothing else to do; the user can clear site data in the browser.
  }
}
