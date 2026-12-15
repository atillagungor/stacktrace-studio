import { useRef, useState } from "react";
import { ClipboardPaste, Eraser, Sparkles, TriangleAlert } from "lucide-react";
import { useI18n } from "../../i18n";
import { MAX_CHARS, getInputStatus } from "../../utils/input";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
}

export function ErrorInput({ value, onChange, onAnalyze }: Props) {
  const { t } = useI18n();
  const ref = useRef<HTMLTextAreaElement>(null);
  const [pasteError, setPasteError] = useState<string | null>(null);
  const status = getInputStatus(value);
  const canAnalyze = status === "ok" || status === "near-limit";

  async function handlePaste() {
    setPasteError(null);
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      ref.current?.focus();
    } catch {
      setPasteError(t("input.pasteBlocked"));
      ref.current?.focus();
    }
  }

  function handleClear() {
    setPasteError(null);
    onChange("");
    ref.current?.focus();
  }

  return (
    <div className="editor">
      <div className="editor__bar">
        <div className="editor__dots" aria-hidden="true">
          <span /> <span /> <span />
        </div>
        <span className="editor__title">error-output.txt</span>
        <div className="editor__tools">
          <button className="btn btn--ghost btn--sm" onClick={handlePaste}>
            <ClipboardPaste size={14} /> {t("input.paste")}
          </button>
          <button className="btn btn--ghost btn--sm" onClick={handleClear} disabled={value.length === 0}>
            <Eraser size={14} /> {t("input.clear")}
          </button>
        </div>
      </div>

      <textarea
        ref={ref}
        className="editor__area"
        value={value}
        onChange={(e) => {
          setPasteError(null);
          onChange(e.target.value);
        }}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && canAnalyze) onAnalyze();
        }}
        placeholder={t("input.placeholder")}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={t("input.aria")}
      />

      <div className="editor__foot">
        <div className="editor__meta">
          <span className={status === "too-long" ? "count count--bad" : "count"}>
            {value.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
          </span>
          {status === "near-limit" && (
            <span className="note note--warn">
              <TriangleAlert size={13} /> {t("input.nearLimit")}
            </span>
          )}
          {status === "too-long" && (
            <span className="note note--bad">
              <TriangleAlert size={13} /> {t("input.tooLong")}
            </span>
          )}
          {pasteError && (
            <span className="note note--warn">
              <TriangleAlert size={13} /> {pasteError}
            </span>
          )}
        </div>
        <button className="btn btn--primary" onClick={onAnalyze} disabled={!canAnalyze}>
          <Sparkles size={16} /> {t("input.analyze")}
          <kbd className="hide-sm">Ctrl ↵</kbd>
        </button>
      </div>
    </div>
  );
}
