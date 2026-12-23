export const themes = ["light", "dark"] as const;

export type Theme = (typeof themes)[number];

export const themeStorageKey = "theme";

export function isTheme(value: string | null | undefined): value is Theme {
  return value === "light" || value === "dark";
}

export function readSystemTheme(): Theme {
  if (typeof window === "undefined") {
    return "light";
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function readStoredTheme(): Theme {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const stored = window.localStorage.getItem(themeStorageKey);
    return isTheme(stored) ? stored : readSystemTheme();
  } catch {
    return readSystemTheme();
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Ignore quota / private-mode write failures.
  }

  window.dispatchEvent(new Event("themechange"));
}

export function toggleTheme() {
  applyTheme(readStoredTheme() === "dark" ? "light" : "dark");
}

export const themeInitScript = `(function(){try{var k=${JSON.stringify(themeStorageKey)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;
