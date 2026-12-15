import { useEffect, useMemo, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { analyze } from "../features/analyzer/analyze";
import { ErrorInput } from "../features/analyzer/ErrorInput";
import { ResultView } from "../features/analyzer/result/ResultView";
import { ExampleChips } from "../features/examples/ExampleChips";
import { HistoryPanel } from "../features/history/HistoryPanel";
import { useI18n } from "../i18n";
import { addEntry, clearHistory, loadHistory, removeEntry, type HistoryEntry } from "../services/historyStorage";

interface Props {
  historyOpen: boolean;
  onCloseHistory: () => void;
}

export function HomePage({ historyOpen, onCloseHistory }: Props) {
  const { t, lang } = useI18n();
  const [input, setInput] = useState("");
  // The text that was analyzed. null = input screen. The result is derived from it, so it follows the language.
  const [analyzed, setAnalyzed] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);
  const analysis = useMemo(() => (analyzed === null ? null : analyze(analyzed, lang)), [analyzed, lang]);

  // Move focus to <main> when the screen changes, so keyboard and screen reader users are not left on a removed button.
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const view = historyOpen ? "history" : analysis ? "result" : "input";
  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
  }, [view]);

  // Reload when the panel opens, in case another tab changed the history.
  useEffect(() => {
    if (historyOpen) setHistory(loadHistory());
  }, [historyOpen]);

  function runAnalysis(text: string) {
    const result = analyze(text, lang);
    setHistory(addEntry({ input: text, title: result.title, technology: result.technology }));
    setAnalyzed(text);
  }

  // "Analyze another error": back to an empty editor, not the previous text.
  function newAnalysis() {
    setInput("");
    setAnalyzed(null);
  }

  function openEntry(entry: HistoryEntry) {
    setInput(entry.input);
    setAnalyzed(entry.input); // re-analyzed in the current language; not saved again
    onCloseHistory();
  }

  return (
    <main ref={mainRef} tabIndex={-1} className={analysis || historyOpen ? "home home--wide" : "home"}>
      {historyOpen ? (
        <HistoryPanel
          entries={history}
          onOpen={openEntry}
          onDelete={(id) => setHistory(removeEntry(id))}
          onClear={() => {
            clearHistory();
            setHistory([]);
          }}
          onBack={onCloseHistory}
        />
      ) : analysis ? (
        <ResultView analysis={analysis} onBack={newAnalysis} />
      ) : (
        <>
          <section className="hero">
            <h1 className="hero__title">
              {t("hero.title")} <span className="grad">{t("hero.accent")}</span>
            </h1>
            <p className="hero__sub">{t("hero.sub")}</p>
          </section>

          <ErrorInput value={input} onChange={setInput} onAnalyze={() => runAnalysis(input)} />
          <ExampleChips onSelect={(ex) => setInput(ex.text)} />
        </>
      )}

      <p className="privacy">
        <Lock size={13} /> {t("privacy.note")}
      </p>
    </main>
  );
}
