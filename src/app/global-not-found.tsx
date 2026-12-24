import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SiteDocument } from "@/components/layout/site-document";
import { NotFoundView } from "@/components/sections/not-found-view";
import { getContent } from "@/data/content";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import "./globals.css";

/**
 * The request-time locale comes from the proxy. It must render dynamically so
 * each locale keeps its own `<html lang>`, title, and copy. `instant = false`
 * allows the blocking render that produces a real 404 status.
 */
export const instant = false;

const LOCALE_HEADER = "x-kava-locale";

async function resolveLocale(): Promise<Locale> {
  const requestHeaders = await headers();
  const value = requestHeaders.get(LOCALE_HEADER) ?? "";

  return isLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await resolveLocale();
  const copy = getContent(locale).notFound;

  return {
    title: `${copy.metadataTitle} — ${siteConfig.name}`,
    description: copy.metadataDescription,
    robots: { index: false, follow: false },
    alternates: null,
    openGraph: null,
    twitter: null,
    icons: {
      icon: [{ url: `/${locale}/icon.svg`, type: "image/svg+xml" }],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b10",
  colorScheme: "dark",
};

export default async function GlobalNotFound() {
  const locale = await resolveLocale();
  const content = getContent(locale);

  return (
    <SiteDocument locale={locale} content={content}>
      <NotFoundView locale={locale} copy={content.notFound} />
    </SiteDocument>
  );
}
