import { useState } from "react";
import { Info, Lock } from "lucide-react";
import { ErrorInput } from "../features/analyzer/ErrorInput";
import { ExampleChips } from "../features/examples/ExampleChips";

export function HomePage() {
  const [input, setInput] = useState("");
  const [analyzeClicked, setAnalyzeClicked] = useState(false);

  return (
    <main className="home">
      <section className="hero">
        <h1 className="hero__title">
          Understand Errors. <span className="grad">Fix Faster.</span>
        </h1>
        <p className="hero__sub">Paste your error and let us explain it.</p>
      </section>

      <ErrorInput
        value={input}
        onChange={(v) => {
          setInput(v);
          setAnalyzeClicked(false);
        }}
        // The analysis engine is Phase 2. Until then we say so instead of faking a result.
        onAnalyze={() => setAnalyzeClicked(true)}
      />

      {analyzeClicked && (
        <div className="notice" role="status">
          <Info size={16} />
          <div>
            <strong>Analysis engine is not built yet.</strong> It arrives in Phase 2 of the roadmap. Your
            input was not sent anywhere.
          </div>
        </div>
      )}

      <ExampleChips
        onSelect={(ex) => {
          setInput(ex.text);
          setAnalyzeClicked(false);
        }}
      />

      <p className="privacy">
        <Lock size={13} /> Everything runs in your browser. Your error text is never uploaded.
      </p>
    </main>
  );
}
