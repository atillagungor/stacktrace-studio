import { History, Moon, Sun, TerminalSquare } from "lucide-react";
import type { Theme } from "../utils/theme";

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: Props) {
  return (
    <header className="header">
      <div className="header__inner">
        <a className="brand" href="./" aria-label="StackTrace Studio home">
          <span className="brand__logo">
            <TerminalSquare size={18} />
          </span>
          <span className="brand__name">StackTrace Studio</span>
        </a>
        <nav className="header__actions">
          {/* History arrives in Phase 5, so the button is intentionally disabled. */}
          <button className="btn btn--ghost" disabled title="History arrives in a later phase">
            <History size={16} />
            <span className="hide-sm">History</span>
            <span className="pill">Soon</span>
          </button>
          <button
            className="btn btn--icon"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
