"use client";

import styles from "@/components/i18n/language-switch.module.css";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LocaleText } from "@/components/i18n/LocaleText";
import { toggleLocale } from "@/i18n/locale";

export function LanguageSwitch() {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      className={styles.switch}
      aria-label={t.switchLanguage}
      onClick={toggleLocale}
    >
      <LocaleText zh="中文" en="EN" />
    </button>
  );
}
