"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Localized, Message } from "@/components/i18n/LocaleText";
import styles from "@/components/share/share.module.css";
import type { ShareItem, ShareType } from "@/data/shares";

const filters: Array<ShareType | "all"> = [
  "all",
  "article",
  "photo",
  "screenshot",
  "video",
];

function typeLabel(type: ShareType | "all") {
  if (type === "all") {
    return <Message pick={(copy) => copy.friends.all} />;
  }
  if (type === "article") {
    return <Message pick={(copy) => copy.friends.article} />;
  }
  if (type === "photo") {
    return <Message pick={(copy) => copy.friends.photo} />;
  }
  if (type === "screenshot") {
    return <Message pick={(copy) => copy.friends.screenshot} />;
  }
  return <Message pick={(copy) => copy.friends.video} />;
}

function ShareCard({ item }: { item: ShareItem }) {
  const content = (
    <>
      {item.type === "photo" || item.type === "screenshot" ? (
        item.src ? (
          <img className={styles.media} src={item.src} alt="" />
        ) : null
      ) : null}
      {item.type === "video" && item.src ? (
        <video className={styles.video} src={item.src} controls preload="metadata" />
      ) : null}
      <div className={styles.body}>
        <p className={styles.meta}>
          <span>{item.date}</span>
          <span>{typeLabel(item.type)}</span>
        </p>
        <h2 className={styles.title}>
          <Localized text={item.title} />
        </h2>
        {item.description ? (
          <p className={styles.text}>
            <Localized text={item.description} />
          </p>
        ) : null}
      </div>
    </>
  );

  if (item.type === "article") {
    return (
      <Link className={styles.card} href={`/friends/${item.id}/`}>
        {content}
      </Link>
    );
  }

  if (item.type === "video" && item.href && !item.src) {
    return (
      <a
        className={styles.card}
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return <article className={styles.card}>{content}</article>;
}

export function ShareGallery({ items }: { items: ShareItem[] }) {
  const [filter, setFilter] = useState<ShareType | "all">("all");
  const visible = useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.type === filter)),
    [filter, items],
  );

  return (
    <>
      <div className={styles.filters}>
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={`${styles.filter} ${filter === item ? styles.filterActive : ""}`}
            onClick={() => setFilter(item)}
          >
            {typeLabel(item)}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className={styles.empty}>
          <Message pick={(copy) => copy.friends.empty} />
        </p>
      ) : (
        <div className={styles.grid}>
          {visible.map((item) => (
            <ShareCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
}
