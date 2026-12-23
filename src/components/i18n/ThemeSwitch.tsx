"use client";

import styles from "@/components/i18n/language-switch.module.css";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Message } from "@/components/i18n/LocaleText";
import { toggleTheme } from "@/i18n/theme";

export function ThemeSwitch() {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      className={styles.switch}
      aria-label={t.switchTheme}
      onClick={toggleTheme}
    >
      <span className={styles.themeLight}>
        <Message pick={(copy) => copy.light} />
      </span>
      <span className={styles.themeDark}>
        <Message pick={(copy) => copy.dark} />
      </span>
    </button>
  );
}
