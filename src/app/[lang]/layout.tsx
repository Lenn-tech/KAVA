import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SiteDocument } from "@/components/layout/site-document";
import { getContent } from "@/data/content";
import { isLocale, localePath, locales } from "@/lib/i18n";
import { getDefaultSocialImage, getSocialMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;

  if (!isLocale(lang)) return {};

  const content = getContent(lang);
  const pageTitle = `${siteConfig.name} — ${content.hero.role}`;
  const socialMetadata = getSocialMetadata({
    locale: lang,
    kind: "website",
    urlPath: localePath(lang),
    title: pageTitle,
    description: content.meta.description,
    image: getDefaultSocialImage(lang),
  });

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: pageTitle,
      template: `%s — ${siteConfig.name}`,
    },
    description: content.meta.description,
    applicationName: siteConfig.name,
    keywords: content.meta.keywords,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: "/en",
        id: "/id",
        "x-default": "/en",
      },
    },
    verification: {
      google: "MdiS4jaz4oEaSs7SmmvvRV9bwoECo3KiCFZblw1AjAA",
    },
    ...socialMetadata,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090b10",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  return (
    <SiteDocument locale={lang} content={getContent(lang)}>
      {children}
    </SiteDocument>
  );
}
