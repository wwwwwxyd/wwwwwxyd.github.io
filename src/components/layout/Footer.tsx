import Link from "next/link";
import { Message } from "@/components/i18n/LocaleText";
import styles from "@/components/layout/shell.module.css";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className={styles.footer}>
      © {site.since} - <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
      <Link href="/" className={styles.footerName}>
        <Message pick={(copy) => copy.name} />
      </Link>
      <br />
      <Message pick={(copy) => copy.rights} />
      <br />
      <Message pick={(copy) => copy.styleCredit} />
      <a
        href="https://skk.moe"
        className={styles.footerName}
        target="_blank"
        rel="noopener noreferrer"
      >
        Sukka
      </a>
    </footer>
  );
}
