"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageSwitch } from "@/components/i18n/LanguageSwitch";
import { ThemeSwitch } from "@/components/i18n/ThemeSwitch";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LocaleText } from "@/components/i18n/LocaleText";
import styles from "@/components/layout/shell.module.css";
import { pageTitleKeys } from "@/data/nav";
import { messages } from "@/i18n/messages";

function normalizePath(pathname: string) {
  if (pathname === "/") {
    return "/";
  }
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function Titlebar({ onMenuClick }: { onMenuClick: () => void }) {
  const pathname = normalizePath(usePathname() ?? "/");
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const titleKey = pageTitleKeys[pathname] ?? "notFound";

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`${styles.titlebar} ${scrolled ? styles.titlebarScrolled : ""}`}>
      <button
        type="button"
        className={styles.menuButton}
        aria-label={t.openNav}
        onClick={onMenuClick}
      >
        ☰
      </button>
      <h2 className={`${styles.title} ${scrolled ? styles.titleVisible : ""}`}>
        <LocaleText zh={messages.zh.nav[titleKey]} en={messages.en.nav[titleKey]} />
      </h2>
      <div className={styles.titlebarActions}>
        <ThemeSwitch />
        <LanguageSwitch />
      </div>
    </div>
  );
}
