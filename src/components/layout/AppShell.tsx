"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { Sidebar } from "@/components/layout/Sidebar";
import { Titlebar } from "@/components/layout/Titlebar";
import styles from "@/components/layout/shell.module.css";

function normalizePath(pathname: string) {
  if (pathname === "/") {
    return "/";
  }
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function ContentArea({ children }: { children: React.ReactNode }) {
  const pathname = normalizePath(usePathname() ?? "/");
  const className = [
    styles.content,
    pathname === "/" ? styles.contentHome : "",
    pathname === "/projects/" || pathname.startsWith("/friends")
      ? styles.contentProjects
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={className}>{children}</div>;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={styles.shell}>
      <button
        type="button"
        className={open ? styles.overlayVisible : styles.overlay}
        aria-label={t.closeNav}
        onClick={() => setOpen(false)}
      />
      <Suspense fallback={<nav className={styles.sidebar} />}>
        <Sidebar open={open} onNavigate={() => setOpen(false)} />
      </Suspense>
      <div className={styles.main}>
        <Suspense fallback={<div className={styles.titlebar} />}>
          <Titlebar onMenuClick={() => setOpen((value) => !value)} />
        </Suspense>
        <Suspense fallback={<div className={styles.content}>{children}</div>}>
          <ContentArea>{children}</ContentArea>
        </Suspense>
      </div>
    </div>
  );
}
