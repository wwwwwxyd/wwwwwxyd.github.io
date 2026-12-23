import type { LocalizedText } from "@/i18n/messages";

export type Writing = {
  title: LocalizedText;
  date: string;
  summary: LocalizedText;
  href: string;
};

export const writings: Writing[] = [
  {
    title: { zh: "示例文章", en: "Sample Post" },
    date: "2026-12-23",
    summary: {
      zh: "把这里换成你自己的文章标题、日期、摘要和链接。",
      en: "Replace this with your own post title, date, summary, and link.",
    },
    href: "https://example.com",
  },
];
