import type { Locale } from "@/i18n/locale";
import type { LocalizedText } from "@/i18n/messages";
import { messages } from "@/i18n/messages";

export function LocaleText({
  zh,
  en,
}: {
  zh: string;
  en: string;
}) {
  return (
    <>
      <span data-lang="zh">{zh}</span>
      <span data-lang="en">{en}</span>
    </>
  );
}

export function Localized({ text }: { text: LocalizedText }) {
  return <LocaleText zh={text.zh} en={text.en} />;
}

export function Message({
  pick,
}: {
  pick: (copy: (typeof messages)[Locale]) => string;
}) {
  return <LocaleText zh={pick(messages.zh)} en={pick(messages.en)} />;
}
