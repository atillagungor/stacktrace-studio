import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useI18n } from "../i18n";
import { copyText } from "../utils/clipboard";

interface Props {
  /** Text to copy. May be a function so large strings are only built on click. */
  text: string | (() => string);
  label?: string;
  className?: string;
}

export function CopyButton({ text, label, className = "" }: Props) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handle(e: React.MouseEvent) {
    e.preventDefault(); // keeps a <summary> from toggling when the button sits inside one
    e.stopPropagation();
    const ok = await copyText(typeof text === "function" ? text() : text);
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  }

  const shown = copied ? t("result.copied") : (label ?? t("result.copy"));
  return (
    <button type="button" className={`copybtn ${copied ? "copybtn--done" : ""} ${className}`} onClick={handle} aria-live="polite">
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span>{shown}</span>
    </button>
  );
}
