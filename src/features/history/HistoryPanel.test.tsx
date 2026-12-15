// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nProvider } from "../../i18n";
import type { HistoryEntry } from "../../services/historyStorage";
import { HistoryPanel } from "./HistoryPanel";

afterEach(cleanup);

const entry = (id: string, title: string): HistoryEntry => ({ id, title, input: `Error: ${title}\n  at x`, createdAt: 1_700_000_000_000, technology: "Node.js" });

function setup(entries: HistoryEntry[]) {
  const handlers = { onOpen: vi.fn(), onDelete: vi.fn(), onClear: vi.fn(), onBack: vi.fn() };
  render(
    <I18nProvider>
      <HistoryPanel entries={entries} {...handlers} />
    </I18nProvider>,
  );
  return handlers;
}

describe("HistoryPanel", () => {
  it("shows an empty state and no clear button", () => {
    setup([]);
    expect(screen.getByText(/No saved analyses yet|Henüz kayıtlı analiz yok/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Clear all|Tümünü temizle/ })).toBeNull();
  });

  it("opens and deletes the right entry", async () => {
    const h = setup([entry("1", "First"), entry("2", "Second")]);
    await userEvent.click(screen.getByRole("button", { name: /^(Open analysis|Analizi aç): Second/ }));
    expect(h.onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: "2" }));
    await userEvent.click(screen.getAllByTitle(/Delete|Sil/)[0]);
    expect(h.onDelete).toHaveBeenCalledWith("1");
  });

  it("asks for confirmation before clearing everything", async () => {
    const h = setup([entry("1", "First")]);
    await userEvent.click(screen.getByRole("button", { name: /Clear all|Tümünü temizle/ }));
    expect(h.onClear).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /Cancel|Vazgeç/ }));
    expect(h.onClear).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: /Clear all|Tümünü temizle/ }));
    await userEvent.click(screen.getByRole("button", { name: /Yes, delete all|Evet, hepsini sil/ }));
    expect(h.onClear).toHaveBeenCalledTimes(1);
  });
});
