import { History, Moon, Sun, TerminalSquare } from "lucide-react";
import { useI18n } from "../i18n";
import type { Theme } from "../utils/theme";
import { LanguageToggle } from "./LanguageToggle";

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  historyOpen: boolean;
  onToggleHistory: () => void;
}

export function Header({ theme, onToggleTheme, historyOpen, onToggleHistory }: Props) {
  const { t } = useI18n();
  return (
    <header className="header">
      <div className="header__inner">
        <a className="brand" href="./" aria-label={t("nav.home")}>
          <span className="brand__logo">
            <TerminalSquare size={18} />
          </span>
          <span className="brand__name">StackTrace Studio</span>
        </a>
        <div className="header__actions">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onToggleHistory}
            aria-pressed={historyOpen}
            aria-label={t("nav.history")}
            title={t("nav.historyTitle")}
          >
            <History size={16} />
            <span className="hide-sm">{t("nav.history")}</span>
          </button>
          <LanguageToggle />
          <button
            className="btn btn--icon"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? t("nav.toLight") : t("nav.toDark")}
            title={t("nav.theme")}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
