import Link from "next/link";
import { Message } from "@/components/i18n/LocaleText";
import styles from "@/components/pages.module.css";

export default function NotFound() {
  return (
    <div className={styles.notFound}>
      <h1 className={styles.pageTitle}>404</h1>
      <p>
        <Message pick={(copy) => copy.notFound.body} />
      </p>
      <p>
        <Link href="/">
          <Message pick={(copy) => copy.notFound.back} />
        </Link>
      </p>
    </div>
  );
}
