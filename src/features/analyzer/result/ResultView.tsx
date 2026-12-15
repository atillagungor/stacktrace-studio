import type { ReactNode } from "react";
import { ArrowLeft, CircleX, FileText, Info, Layers, Lightbulb, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";
import { CopyButton } from "../../../components/CopyButton";
import { RichText } from "../../../components/RichText";
import { useI18n } from "../../../i18n";
import type { Key } from "../../../i18n/en";
import type { ErrorAnalysis, Severity } from "../../../types/analysis";
import { StackViewer } from "./StackViewer";
import { bulletsText, factLabel, factValue, solutionsText, stackText, toMarkdown } from "./format";

interface Props {
  analysis: ErrorAnalysis;
  onBack: () => void;
}

const SEVERITY_ICON: Record<Severity, ReactNode> = {
  error: <CircleX size={22} />,
  warning: <TriangleAlert size={22} />,
  info: <Info size={22} />,
};

interface SectionProps {
  icon: ReactNode;
  title: string;
  tag?: { text: string; warn?: boolean };
  count?: string;
  copy?: string;
  /** When set, the section can be collapsed. */
  collapsible?: { defaultOpen: boolean };
  children: ReactNode;
}

function Section({ icon, title, tag, count, copy, collapsible, children }: SectionProps) {
  const head = (
    <>
      <span className="section__title">
        {icon} {title}
        {tag && <span className={tag.warn ? "tag tag--warn" : "tag"}>{tag.text}</span>}
        {count && <span className="section__count">{count}</span>}
      </span>
      {copy !== undefined && <CopyButton text={copy} />}
    </>
  );
  if (collapsible) {
    return (
      <details className="section" open={collapsible.defaultOpen}>
        <summary className="section__head section__head--toggle">{head}</summary>
        <div className="section__body">{children}</div>
      </details>
    );
  }
  return (
    <section className="section">
      <div className="section__head">{head}</div>
      <div className="section__body">{children}</div>
    </section>
  );
}

export function ResultView({ analysis: a, onBack }: Props) {
  const { t } = useI18n();
  const known = a.matchedPatternId !== null;
  const firstLine = a.originalInput.split("\n").find((l) => l.trim())?.trim() ?? "";

  return (
    <div className="rv" role="region" aria-label={t("result.aria")}>
      <div className="rv__bar">
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          <ArrowLeft size={16} /> {t("result.new")}
        </button>
        <code className="rv__input" title={firstLine}>
          {firstLine}
        </code>
        <CopyButton text={() => toMarkdown(a, t)} label={t("result.copyAll")} className="copybtn--solid" />
      </div>

      <header className={`rv__hero sev--${a.severity}`}>
        <span className="rv__sev" title={t(`sev.${a.severity}` as Key)}>
          {SEVERITY_ICON[a.severity]}
        </span>
        <div className="rv__heroText">
          <h1 className="rv__title">{a.title}</h1>
          <div className="badges">
            {a.technologies.map((tech, i) => (
              <span key={tech} className={i === 0 ? "badge badge--accent" : "badge"}>
                {tech}
              </span>
            ))}
            <span className={`badge badge--${a.confidence}`}>{t(`conf.${a.confidence}` as Key)}</span>
            <span className="badge badge--soft">{a.category}</span>
          </div>
          <p className="rv__summary">
            <RichText text={a.summary} />
          </p>
          {!a.technologyCertain && (
            <p className="hint">
              <TriangleAlert size={14} /> {t("result.guess")}
            </p>
          )}
        </div>
      </header>

      <div className="rv__grid">
        <div className="rv__main">
          <Section
            icon={<Wrench size={16} />}
            title={t(known ? "result.solutions" : "result.whereToStart")}
            count={t("result.steps", { n: a.solutions.length })}
            copy={solutionsText(a)}
          >
            <ol className="steps">
              {a.solutions.map((s, i) => (
                <li key={i}>
                  <RichText text={s} />
                </li>
              ))}
            </ol>
          </Section>

          {known ? (
            <Section
              icon={<Lightbulb size={16} />}
              title={t("result.causes")}
              tag={{ text: t("result.unverified"), warn: true }}
              copy={bulletsText(a.possibleCauses)}
              collapsible={{ defaultOpen: true }}
            >
              <ul className="bullets">
                {a.possibleCauses.map((c, i) => (
                  <li key={i}>
                    <RichText text={c} />
                  </li>
                ))}
              </ul>
            </Section>
          ) : (
            <p className="note-box">{t("result.noCauses")}</p>
          )}

          {a.prevention.length > 0 && (
            <Section
              icon={<ShieldCheck size={16} />}
              title={t("result.prevention")}
              copy={bulletsText(a.prevention)}
              collapsible={{ defaultOpen: false }}
            >
              <ul className="bullets">
                {a.prevention.map((p, i) => (
                  <li key={i}>
                    <RichText text={p} />
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>

        <aside className="rv__side">
          {a.stackFrames.length > 0 && (
            <Section
              icon={<Layers size={16} />}
              title={t("result.stack")}
              tag={{ text: t("result.parsed") }}
              copy={stackText(a)}
            >
              <StackViewer frames={a.stackFrames} />
            </Section>
          )}

          {a.facts.length > 0 && (
            <Section icon={<ShieldCheck size={16} />} title={t("result.facts")} tag={{ text: t("result.verified") }}>
              <dl className="facts">
                {a.facts.map((f, i) => (
                  <div key={i} className="facts__row">
                    <dt>{factLabel(f, t)}</dt>
                    <dd>{factValue(f, t)}</dd>
                  </div>
                ))}
              </dl>
            </Section>
          )}

          <Section
            icon={<FileText size={16} />}
            title={t("result.original")}
            copy={a.originalInput}
            collapsible={{ defaultOpen: false }}
          >
            <pre className="original">{a.originalInput}</pre>
          </Section>
        </aside>
      </div>
    </div>
  );
}
