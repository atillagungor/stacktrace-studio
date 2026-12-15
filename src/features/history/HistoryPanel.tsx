import { useState } from "react";
import { ArrowLeft, Lock, Trash2 } from "lucide-react";
import { useI18n } from "../../i18n";
import type { HistoryEntry } from "../../services/historyStorage";

interface Props {
  entries: HistoryEntry[];
  onOpen: (entry: HistoryEntry) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  onBack: () => void;
}

export function HistoryPanel({ entries, onOpen, onDelete, onClear, onBack }: Props) {
  const { t, lang } = useI18n();
  const [confirming, setConfirming] = useState(false);
  const fmt = new Intl.DateTimeFormat(lang === "tr" ? "tr-TR" : "en-GB", { dateStyle: "medium", timeStyle: "short" });

  return (
    <section className="hist" aria-labelledby="hist-title">
      <div className="hist__bar">
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          <ArrowLeft size={16} /> {t("history.back")}
        </button>
        <h1 id="hist-title" className="hist__title">
          {t("history.title")} <span className="hist__count">{t("history.count", { n: entries.length })}</span>
        </h1>
        {entries.length > 0 &&
          (confirming ? (
            <span className="hist__confirm" role="alert">
              {t("history.confirmClear", { n: entries.length })}
              <button
                type="button"
                className="btn btn--sm btn--danger"
                onClick={() => {
                  onClear();
                  setConfirming(false);
                }}
              >
                {t("history.confirmYes")}
              </button>
              <button type="button" className="btn btn--sm btn--ghost" onClick={() => setConfirming(false)}>
                {t("history.cancel")}
              </button>
            </span>
          ) : (
            <button type="button" className="btn btn--sm btn--ghost" onClick={() => setConfirming(true)}>
              <Trash2 size={14} /> {t("history.clearAll")}
            </button>
          ))}
      </div>

      <p className="hist__privacy">
        <Lock size={13} /> {t("history.privacy")}
      </p>

      {entries.length === 0 ? (
        <p className="hist__empty">{t("history.empty")}</p>
      ) : (
        <ul className="hist__list">
          {entries.map((e) => {
            const title = e.title || t("history.untitled");
            return (
              <li key={e.id} className="hist__item">
                <button type="button" className="hist__open" onClick={() => onOpen(e)} aria-label={t("history.openAria", { title })}>
                  <span className="hist__itemTitle">{title}</span>
                  <span className="hist__meta">
                    <span className="badge badge--accent">{e.technology}</span>
                    <time dateTime={new Date(e.createdAt).toISOString()}>{fmt.format(e.createdAt)}</time>
                  </span>
                  <span className="hist__preview">{e.input.trim().split("\n")[0].slice(0, 160)}</span>
                </button>
                <button
                  type="button"
                  className="btn btn--icon hist__del"
                  onClick={() => onDelete(e.id)}
                  aria-label={t("history.deleteAria", { title })}
                  title={t("history.delete")}
                >
                  <Trash2 size={15} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
