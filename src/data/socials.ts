import type { LocalizedText } from "@/i18n/messages";
import type { SocialIconName } from "@/components/ui/SocialIcon";

export type SocialLink = {
  href: string;
  label: LocalizedText;
  brandColor: string;
  icon: SocialIconName;
};

export const socials: SocialLink[] = [
  {
    href: "https://github.com/wwwwwxyd",
    label: { zh: "GitHub", en: "GitHub" },
    brandColor: "var(--github)",
    icon: "github",
  },
  /*{
    href: "https://example.com",
    label: { zh: "博客", en: "Blog" },
    brandColor: "var(--active)",
    icon: "blog",
  },*/
  {
    href: "https://steamcommunity.com/id/wwwwwxyd",
    label: { zh: "Steam", en: "Steam" },
    brandColor: "#66c0f4",
    icon: "steam",
  },
  {
    href: "mailto:wxyd11@126.com",
    label: { zh: "E-mail", en: "E-mail" },
    brandColor: "#4b9ce2",
    icon: "email",
  },
];
