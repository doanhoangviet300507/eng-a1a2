export type Prefs = { theme?: "light" | "dark" | "auto"; size?: "normal" | "large" };
export function applyPrefs(p: Prefs) {
  const root = document.documentElement;
  if (p.theme && p.theme !== "auto") root.dataset.theme = p.theme; else delete root.dataset.theme;
  root.dataset.size = p.size ?? "normal";
}
