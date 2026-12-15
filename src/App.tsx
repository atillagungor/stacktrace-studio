import { useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { applyTheme, getInitialTheme, type Theme } from "./utils/theme";

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
  }

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <HomePage />
    </>
  );
}
