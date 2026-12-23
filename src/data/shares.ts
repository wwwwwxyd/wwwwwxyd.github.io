import type { LocalizedText } from "@/i18n/messages";

export type ShareType = "article" | "photo" | "screenshot" | "video";

export type ShareItem = {
  id: string;
  type: ShareType;
  title: LocalizedText;
  date: string;
  description?: LocalizedText;
  src?: string;
  href?: string;
  body?: LocalizedText;
};

export const shares: ShareItem[] = [
  // 文章示例：
  // {
  //   id: "my-article",
  //   type: "article",
  //   title: { zh: "文章标题", en: "Article title" },
  //   date: "2026-12-23",
  //   description: { zh: "一句摘要", en: "A short summary" },
  //   body: { zh: "正文第一段\n\n正文第二段", en: "First paragraph\n\nSecond paragraph" },
  // },
  // 照片示例：先把图片放到 public/share/photos/park.jpg
  // {
  //   id: "park-photo",
  //   type: "photo",
  //   title: { zh: "公园", en: "Park" },
  //   date: "2026-12-23",
  //   src: "/share/photos/park.jpg",
  // },
  // 游戏截图示例：先把图片放到 public/share/screenshots/game.png
  // {
  //   id: "game-shot",
  //   type: "screenshot",
  //   title: { zh: "游戏截图", en: "Game screenshot" },
  //   date: "2026-12-23",
  //   src: "/share/screenshots/game.png",
  // },
  // 视频示例：本地文件放到 public/share/videos/clip.mp4，或填写外部链接 href
  // {
  //   id: "clip",
  //   type: "video",
  //   title: { zh: "一段视频", en: "A video" },
  //   date: "2026-12-23",
  //   src: "/share/videos/clip.mp4",
  // },
];

export function getShare(id: string) {
  return shares.find((item) => item.id === id);
}
