import type { Metadata } from "next";
import { Message } from "@/components/i18n/LocaleText";
import { ShareGallery } from "@/components/share/ShareGallery";
import styles from "@/components/share/share.module.css";
import pageStyles from "@/components/pages.module.css";
import { shares } from "@/data/shares";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("Share", "分享");

export default function SharePage() {
  return (
    <div className={styles.page}>
      <h1 className={pageStyles.pageTitle}>
        <Message pick={(copy) => copy.friends.title} />
      </h1>
      <p className={pageStyles.lead}>
        <Message pick={(copy) => copy.friends.lead} />
      </p>
      <ShareGallery items={shares} />
    </div>
  );
}
