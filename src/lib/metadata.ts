import type { Metadata } from "next";
import { site } from "@/data/site";

export function createMetadata(title: string, description = site.description): Metadata {
  const fullTitle = title === site.title ? site.title : `${title} - ${site.name}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: title === site.title ? `${site.url}/` : undefined,
    },
  };
}
