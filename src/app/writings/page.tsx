import type { Metadata } from "next";
import { Localized, Message } from "@/components/i18n/LocaleText";
import styles from "@/components/pages.module.css";
import { writings } from "@/data/writings";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("Writings", "文章列表");

export default function WritingsPage() {
  return (
    <>
      <h1 className={styles.pageTitle}>
        <Message pick={(copy) => copy.writings.title} />
      </h1>
      <p className={styles.lead}>
        <Message pick={(copy) => copy.writings.lead} />
      </p>
      <div className={styles.cardList}>
        {writings.map((item) => (
          <a
            key={item.href}
            className={styles.card}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <p className={styles.meta}>{item.date}</p>
            <h2 className={styles.cardTitle}>
              <Localized text={item.title} />
            </h2>
            <p className={styles.cardText}>
              <Localized text={item.summary} />
            </p>
          </a>
        ))}
      </div>
    </>
  );
}
