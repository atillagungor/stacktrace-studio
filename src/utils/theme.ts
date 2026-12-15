export type Theme = "light" | "dark";

const KEY = "sts.theme";

export function getInitialTheme(): Theme {
  // index.html already applied the theme before first paint; read it back.
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage may be unavailable (private mode); the theme still applies for this session.
  }
}
