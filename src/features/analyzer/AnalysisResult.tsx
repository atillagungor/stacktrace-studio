import { CircleAlert, Layers, Lightbulb, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import type { ErrorAnalysis } from "../../types/analysis";
import { formatLocation } from "./stack/parseStackFrames";

interface Props {
  analysis: ErrorAnalysis;
}

const CONFIDENCE_LABEL = { high: "High confidence", medium: "Medium confidence", low: "Low confidence" } as const;

/** Minimal result view for Phase 2. The full results screen (copy actions, stack viewer) is Phase 4. */
export function AnalysisResult({ analysis: a }: Props) {
  const known = a.matchedPatternId !== null;

  return (
    <section className="result" aria-live="polite" aria-label="Analysis result">
      <header className="result__head">
        <h2 className="result__title">{a.title}</h2>
        <div className="badges">
          {a.technologies.map((t, i) => (
            <span key={t} className={i === 0 ? "badge badge--accent" : "badge"}>
              {t}
            </span>
          ))}
          <span className={`badge badge--${a.confidence}`}>{CONFIDENCE_LABEL[a.confidence]}</span>
        </div>
      </header>

      {!a.technologyCertain && (
        <p className="hint">
          <TriangleAlert size={14} /> Technology detection is a best guess; the input has little evidence for it.
        </p>
      )}

      <div className="card">
        <h3 className="card__title">
          <CircleAlert size={15} /> Summary
        </h3>
        <p className="card__text">{a.summary}</p>
      </div>

      {a.facts.length > 0 && (
        <div className="card">
          <h3 className="card__title">
            <ShieldCheck size={15} /> Found in your input <span className="tag">verified</span>
          </h3>
          <ul className="list list--mono">
            {a.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      )}

      {a.stackFrames.length > 0 && (
        <div className="card">
          <h3 className="card__title">
            <Layers size={15} /> Stack trace <span className="tag">parsed</span>
          </h3>
          <ol className="frames">
            {a.stackFrames.map((f, i) => (
              <li key={i} className={f.isLibrary ? "frame frame--lib" : "frame"}>
                <span className="frame__fn">{f.functionName ?? "(anonymous)"}</span>
                <span className="frame__loc">{formatLocation(f)}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {known && (
        <div className="card">
          <h3 className="card__title">
            <Lightbulb size={15} /> Possible causes <span className="tag tag--warn">not verified</span>
          </h3>
          <ul className="list">
            {a.possibleCauses.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="card">
        <h3 className="card__title">
          <Wrench size={15} /> {known ? "Suggested solutions" : "Where to start"}
        </h3>
        <ol className="list list--num">
          {a.solutions.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>

      {a.prevention.length > 0 && (
        <div className="card">
          <h3 className="card__title">
            <ShieldCheck size={15} /> How to prevent it
          </h3>
          <ul className="list">
            {a.prevention.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
