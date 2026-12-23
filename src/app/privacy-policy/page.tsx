import type { Metadata } from "next";
import { Message } from "@/components/i18n/LocaleText";
import styles from "@/components/pages.module.css";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("Privacy Policy", "隐私政策");

export default function PrivacyPolicyPage() {
  return (
    <article className={styles.prose}>
      <h1 className={styles.pageTitle}>
        <Message pick={(copy) => copy.privacy.title} />
      </h1>
      <p className={styles.lead}>
        <Message pick={(copy) => copy.privacy.lead} />
      </p>
      <h2>
        <Message pick={(copy) => copy.privacy.collectTitle} />
      </h2>
      <p>
        <Message pick={(copy) => copy.privacy.collectBody} />
      </p>
      <h2>
        <Message pick={(copy) => copy.privacy.contactTitle} />
      </h2>
      <p>
        <Message pick={(copy) => copy.privacy.contactBody} />
      </p>
    </article>
  );
}
