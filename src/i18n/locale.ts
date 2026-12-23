export const locales = ["zh", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "zh";
export const localeStorageKey = "locale";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "zh" || value === "en";
}

export function htmlLang(locale: Locale) {
  return locale === "en" ? "en" : "zh-CN";
}

export function readStoredLocale(): Locale {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  try {
    const stored = window.localStorage.getItem(localeStorageKey);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

export function applyLocale(locale: Locale) {
  document.documentElement.dataset.locale = locale;
  document.documentElement.lang = htmlLang(locale);

  try {
    window.localStorage.setItem(localeStorageKey, locale);
  } catch {
    // Ignore quota / private-mode write failures.
  }

  window.dispatchEvent(new Event("localechange"));
}

export function toggleLocale() {
  applyLocale(readStoredLocale() === "en" ? "zh" : "en");
}

export const localeInitScript = `(function(){try{var k=${JSON.stringify(localeStorageKey)};var l=localStorage.getItem(k);if(l!=="en"&&l!=="zh")l=${JSON.stringify(defaultLocale)};document.documentElement.dataset.locale=l;document.documentElement.lang=l==="en"?"en":"zh-CN";}catch(e){}})();`;
