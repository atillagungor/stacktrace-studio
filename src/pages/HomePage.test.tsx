// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { I18nProvider } from "../i18n";
import { MAX_CHARS } from "../utils/input";
import { HomePage } from "./HomePage";

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("sts.lang", "en");
  window.scrollTo = () => {};
});
afterEach(cleanup);

// Mirrors how App owns the history toggle.
function Harness() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen((o) => !o)}>toggle-history</button>
      <HomePage historyOpen={open} onCloseHistory={() => setOpen(false)} />
    </>
  );
}

const renderApp = () =>
  render(
    <I18nProvider>
      <Harness />
    </I18nProvider>,
  );

const editor = () => screen.getByLabelText("Error output") as HTMLTextAreaElement;
const analyzeBtn = () => screen.getByRole("button", { name: /Analyze Error/ });
const ERR = "TypeError: Cannot read properties of undefined (reading 'x')\n    at run (/app/a.js:1:1)";

describe("HomePage", () => {
  it("disables Analyze for empty and too-long input", async () => {
    renderApp();
    expect((analyzeBtn() as HTMLButtonElement).disabled).toBe(true);
    await userEvent.click(editor());
    await userEvent.paste("x".repeat(MAX_CHARS + 1));
    expect((analyzeBtn() as HTMLButtonElement).disabled).toBe(true);
  });

  it("analyzes with Ctrl+Enter and shows the result", async () => {
    renderApp();
    await userEvent.click(editor());
    await userEvent.paste(ERR);
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    expect(screen.getByRole("region", { name: "Analysis result" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
  });

  it("clears the editor when starting another analysis", async () => {
    renderApp();
    await userEvent.click(editor());
    await userEvent.paste(ERR);
    await userEvent.click(analyzeBtn());
    await userEvent.click(screen.getByRole("button", { name: /Analyze another error/ }));
    expect(editor().value).toBe("");
  });

  it("saves to history, reopens an entry, and starts clean afterwards", async () => {
    renderApp();
    await userEvent.click(editor());
    await userEvent.paste(ERR);
    await userEvent.click(analyzeBtn());
    await userEvent.click(screen.getByRole("button", { name: /Analyze another error/ }));

    await userEvent.click(screen.getByText("toggle-history"));
    const item = screen.getByRole("button", { name: /^Open analysis:/ });
    await userEvent.click(item);
    expect(screen.getByRole("region", { name: "Analysis result" })).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: /Analyze another error/ }));
    expect(editor().value).toBe("");
  });

  it("moves focus to the main area when the screen changes", async () => {
    renderApp();
    await userEvent.click(editor());
    await userEvent.paste(ERR);
    await userEvent.click(analyzeBtn());
    expect(document.activeElement).toBe(screen.getByRole("main"));
  });

  it("does not save the same analysis again when reopened from history", async () => {
    renderApp();
    await userEvent.click(editor());
    await userEvent.paste(ERR);
    await userEvent.click(analyzeBtn());
    await userEvent.click(screen.getByRole("button", { name: /Analyze another error/ }));
    await userEvent.click(screen.getByText("toggle-history"));
    await userEvent.click(screen.getByRole("button", { name: /^Open analysis:/ }));
    const stored = JSON.parse(localStorage.getItem("sts.history.v1") ?? "{}") as { entries: unknown[] };
    expect(stored.entries).toHaveLength(1);
  });
});
