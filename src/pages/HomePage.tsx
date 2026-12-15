import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { analyze } from "../features/analyzer/analyze";
import { AnalysisResult } from "../features/analyzer/AnalysisResult";
import { ErrorInput } from "../features/analyzer/ErrorInput";
import { ExampleChips } from "../features/examples/ExampleChips";
import type { ErrorAnalysis } from "../types/analysis";

export function HomePage() {
  const [input, setInput] = useState("");
  const [analysis, setAnalysis] = useState<ErrorAnalysis | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (analysis) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [analysis]);

  return (
    <main className="home">
      <section className="hero">
        <h1 className="hero__title">
          Understand Errors. <span className="grad">Fix Faster.</span>
        </h1>
        <p className="hero__sub">Paste your error and let us explain it.</p>
      </section>

      <ErrorInput value={input} onChange={setInput} onAnalyze={() => setAnalysis(analyze(input))} />

      <ExampleChips
        onSelect={(ex) => {
          setInput(ex.text);
          setAnalysis(null);
        }}
      />

      <div ref={resultRef} className="result-anchor">
        {analysis && <AnalysisResult analysis={analysis} />}
      </div>

      <p className="privacy">
        <Lock size={13} /> Everything runs in your browser. Your error text is never uploaded.
      </p>
    </main>
  );
}
