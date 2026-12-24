import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { enContent } from "./en";
import { idContent } from "./id";

/** The only source of truth for localized page content. */
const contentByLocale: Record<Locale, SiteContent> = {
  en: enContent,
  id: idContent,
};

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}
