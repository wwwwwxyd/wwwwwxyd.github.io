import type { LocalizedText } from "@/i18n/messages";

export type Project = {
  name: LocalizedText;
  description: LocalizedText;
  href?: string;
};

export const projects: Project[] = [
  {
    name: { zh: "智慧康养云平台", en: "Smart Elderly-care Cloud Platform" },
    description: {
      zh: "参与了智慧康养云平台的api接入汇总开发。",
      en: "I worked on API integration and aggregation for the smart elderly-care cloud platform.",
    },
  },
  {
    name: {
      zh: "母婴照护管理云平台",
      en: "Maternal and Infant Care Management Cloud Platform",
    },
    description: {
      zh: "参与了母婴照护管理云平台的短信api接入开发。",
      en: "I worked on SMS API integration for the maternal and infant care management cloud platform.",
    },
  },
];
