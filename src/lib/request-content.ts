import { lang } from "next/root-params";
import { getContent } from "@/data/content";
import { defaultLocale, isLocale } from "@/lib/i18n";

/**
 * Resolves the locale for server components that do not receive `params`,
 * such as `not-found.tsx`. Invalid values fall back to the default locale
 * instead of throwing, so the 404 boundary can always render.
 */
export async function getRequestContent() {
  const value = await lang();
  const locale = isLocale(value) ? value : defaultLocale;

  return { locale, content: getContent(locale) };
}
