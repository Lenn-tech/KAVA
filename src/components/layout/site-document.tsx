import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SiteBackdrop } from "@/components/layout/site-backdrop";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { SiteContent } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { sections } from "@/lib/sections";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

type SiteDocumentProps = {
  locale: Locale;
  content: SiteContent;
  children: ReactNode;
};

/**
 * Shared localized HTML document. Used by the locale layout and by the global
 * not-found page, which bypasses the layout and must return its own `<html>`.
 */
export function SiteDocument({ locale, content, children }: SiteDocumentProps) {
  const nav = sections.map((section) => ({
    id: section.id,
    primaryNav: section.primaryNav,
    ...content.sections[section.id],
  }));

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-ink selection:bg-accent/45 selection:text-white">
        <a href="#main-content" className="skip-link">
          {content.ui.skipToContent}
        </a>

        <SiteBackdrop />
        <SiteHeader
          locale={locale}
          role={content.hero.role}
          tagline={content.hero.headerTagline}
          nav={nav}
          labels={content.ui}
        />

        <main id="main-content" className="relative z-10 flex-1">
          {children}
        </main>

        <SiteFooter
          locale={locale}
          role={content.hero.role}
          rights={content.ui.rights}
          backToTop={content.ui.backToTop}
          logoLabel={content.ui.logoLabel}
        />
      </body>
    </html>
  );
}
