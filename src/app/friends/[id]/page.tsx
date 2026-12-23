import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Localized, Message } from "@/components/i18n/LocaleText";
import styles from "@/components/share/share.module.css";
import pageStyles from "@/components/pages.module.css";
import { getShare, shares } from "@/data/shares";
import { createMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  const ids = shares
    .filter((item) => item.type === "article")
    .map((item) => ({ id: item.id }));

  return ids.length > 0 ? ids : [{ id: "placeholder" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = getShare(id);
  return createMetadata(item?.title.zh ?? "Share", "分享");
}

export default async function ShareArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = getShare(id);

  if (!item || item.type !== "article") {
    notFound();
  }

  const paragraphs = (item.body?.zh ?? "")
    .split(/\n\s*\n/)
    .map((text) => text.trim())
    .filter(Boolean);
  const english = (item.body?.en ?? "")
    .split(/\n\s*\n/)
    .map((text) => text.trim())
    .filter(Boolean);

  return (
    <article className={styles.article}>
      <Link className={styles.back} href="/friends/">
        <Message pick={(copy) => copy.friends.back} />
      </Link>
      <p className={pageStyles.meta}>{item.date}</p>
      <h1 className={pageStyles.pageTitle}>
        <Localized text={item.title} />
      </h1>
      <div className={styles.articleBody}>
        {paragraphs.map((text, index) => (
          <p key={`zh-${index}`}>
            <Localized
              text={{
                zh: text,
                en: english[index] ?? text,
              }}
            />
          </p>
        ))}
      </div>
    </article>
  );
}
