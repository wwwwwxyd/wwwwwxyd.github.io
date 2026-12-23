"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Localized, Message } from "@/components/i18n/LocaleText";
import { Footer } from "@/components/layout/Footer";
import styles from "@/components/layout/shell.module.css";
import { NavIcon } from "@/components/ui/NavIcon";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { primaryNav } from "@/data/nav";
import { socials } from "@/data/socials";

function normalizePath(pathname: string) {
  if (pathname === "/") {
    return "/";
  }
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function Sidebar({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  const pathname = normalizePath(usePathname() ?? "/");

  return (
    <nav className={`${styles.sidebar} ${open ? styles.sidebarOpen : ""}`}>
      <div className={styles.sidebarHeader}>
        <Link href="/" className={styles.brand} onClick={onNavigate}>
          <Message pick={(copy) => copy.name} />
        </Link>
      </div>
      <div className={styles.nav}>
        <ul>
          {primaryNav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                  onClick={onNavigate}
                >
                  <span className={styles.navLinkMain}>
                    <NavIcon name={item.key} className={styles.navIcon} />
                    <Message pick={(copy) => copy.nav[item.key]} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <h2 className={styles.groupLabel}>
          <Message pick={(copy) => copy.online} />
        </h2>
        <ul>
          {socials.map((item) => {
            const mail = item.href.startsWith("mailto:");
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.navLink}
                  target={mail ? undefined : "_blank"}
                  rel={mail ? undefined : "noopener noreferrer nofollow external"}
                >
                  <span className={styles.navLinkMain}>
                    <SocialIcon name={item.icon} className={styles.navIcon} />
                    <Localized text={item.label} />
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <Footer />
    </nav>
  );
}
