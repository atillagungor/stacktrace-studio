import { History, Moon, Sun, TerminalSquare } from "lucide-react";
import { useI18n } from "../i18n";
import type { Theme } from "../utils/theme";
import { LanguageToggle } from "./LanguageToggle";

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: Props) {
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
        <nav className="header__actions">
          {/* History arrives in Phase 5, so the button is intentionally disabled. */}
          <button className="btn btn--ghost" disabled title={t("nav.historyTitle")}>
            <History size={16} />
            <span className="hide-sm">{t("nav.history")}</span>
            <span className="pill">{t("nav.soon")}</span>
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
        </nav>
      </div>
    </header>
  );
}
