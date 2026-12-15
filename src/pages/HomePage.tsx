import { useEffect, useMemo, useState } from "react";
import { Lock } from "lucide-react";
import { analyze } from "../features/analyzer/analyze";
import { ErrorInput } from "../features/analyzer/ErrorInput";
import { ResultView } from "../features/analyzer/result/ResultView";
import { ExampleChips } from "../features/examples/ExampleChips";
import { useI18n } from "../i18n";

export function HomePage() {
  const { t, lang } = useI18n();
  const [input, setInput] = useState("");
  // The text that was analyzed. null = input screen. The result is derived from it, so it follows the language.
  const [analyzed, setAnalyzed] = useState<string | null>(null);
  const analysis = useMemo(() => (analyzed === null ? null : analyze(analyzed, lang)), [analyzed, lang]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [analyzed === null]);

  return (
    <main className={analysis ? "home home--wide" : "home"}>
      {analysis ? (
        <ResultView analysis={analysis} onBack={() => setAnalyzed(null)} />
      ) : (
        <>
          <section className="hero">
            <h1 className="hero__title">
              Understand Errors. <span className="grad">Fix Faster.</span>
            </h1>
            <p className="hero__sub">{t("hero.sub")}</p>
          </section>

          <ErrorInput value={input} onChange={setInput} onAnalyze={() => setAnalyzed(input)} />
          <ExampleChips onSelect={(ex) => setInput(ex.text)} />
        </>
      )}

      <p className="privacy">
        <Lock size={13} /> {t("privacy.note")}
      </p>
    </main>
  );
}
