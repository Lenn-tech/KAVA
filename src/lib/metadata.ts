import type { Metadata } from "next";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/site";

const DEFAULT_SOCIAL_IMAGE = {
  path: "/images/og/kava.png",
  width: 1200,
  height: 630,
  type: "image/png",
} as const;

const DEFAULT_SOCIAL_IMAGE_ALT: Record<Locale, string> = {
  en: "KAVA card for Valent, Full-Stack Developer: Complex systems. Effortless experiences.",
  id: "Kartu KAVA untuk Valent, Full-Stack Developer: Complex systems. Effortless experiences.",
};

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: "en_US",
  id: "id_ID",
};

export type SocialImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: string;
};

type SocialMetadataInput = {
  locale: Locale;
  kind: "website" | "article";
  urlPath: string;
  title: string;
  description: string;
  image: SocialImage;
};

function getOtherLocale(locale: Locale): Locale {
  return locale === "en" ? "id" : "en";
}

function getImageType(src: string): string {
  const path = src.split("?")[0].toLowerCase();

  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
  if (path.endsWith(".webp")) return "image/webp";
  if (path.endsWith(".avif")) return "image/avif";

  return "image/png";
}

/** The default 1200 × 630 KAVA social card, resolved against production. */
export function getDefaultSocialImage(locale: Locale): SocialImage {
  return {
    url: absoluteUrl(DEFAULT_SOCIAL_IMAGE.path),
    width: DEFAULT_SOCIAL_IMAGE.width,
    height: DEFAULT_SOCIAL_IMAGE.height,
    alt: DEFAULT_SOCIAL_IMAGE_ALT[locale],
    type: DEFAULT_SOCIAL_IMAGE.type,
  };
}

/**
 * Projects use their existing cover when it has a landscape, social-card
 * shape; portrait phone screenshots fall back to the KAVA social card.
 */
export function getProjectSocialImage(
  locale: Locale,
  project: Project,
): SocialImage {
  const cover = project.cover;

  if (cover) {
    const aspectRatio = cover.width / cover.height;
    const suitsSocialCard =
      cover.width >= 600 && aspectRatio >= 1.4 && aspectRatio <= 2.2;

    if (suitsSocialCard) {
      return {
        url: absoluteUrl(cover.src),
        width: cover.width,
        height: cover.height,
        alt: cover.alt,
        type: getImageType(cover.src),
      };
    }
  }

  return getDefaultSocialImage(locale);
}

/** Shared localized Open Graph and Twitter/X card metadata. */
export function getSocialMetadata({
  locale,
  kind,
  urlPath,
  title,
  description,
  image,
}: SocialMetadataInput): Pick<Metadata, "openGraph" | "twitter"> {
  const shared = {
    locale: OPEN_GRAPH_LOCALES[locale],
    alternateLocale: OPEN_GRAPH_LOCALES[getOtherLocale(locale)],
    url: absoluteUrl(urlPath),
    siteName: siteConfig.name,
    title,
    description,
    images: [image],
  };

  return {
    openGraph:
      kind === "article"
        ? { type: "article", ...shared }
        : { type: "website", ...shared },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
