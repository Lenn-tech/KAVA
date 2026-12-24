"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import type { UiCopy } from "@/lib/content";
import { switchLocalePath, type Locale } from "@/lib/i18n";

type LocaleSwitchProps = {
  locale: Locale;
  labels: Pick<
    UiCopy,
    "languageNav" | "switchToEnglish" | "switchToIndonesian"
  >;
};

function otherLocaleOf(locale: Locale): Locale {
  return locale === "en" ? "id" : "en";
}

function SwitchLink({
  locale,
  labels,
  href,
}: LocaleSwitchProps & { href: string }) {
  const targetLocale = otherLocaleOf(locale);
  const label =
    targetLocale === "en" ? labels.switchToEnglish : labels.switchToIndonesian;

  return (
    <nav aria-label={labels.languageNav}>
      <Link
        href={href}
        hrefLang={targetLocale}
        aria-label={label}
        scroll={false}
        className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted backdrop-blur-md transition-colors duration-300 hover:border-white/[0.18] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
      >
        <Languages
          aria-hidden="true"
          className="size-3.5 text-accent-bright"
          strokeWidth={1.7}
        />
        {targetLocale.toUpperCase()}
      </Link>
    </nav>
  );
}

/**
 * Links to the current page in the other locale. Reads `usePathname()` so the
 * language switch keeps the route (homepage, project detail, 404) intact.
 */
export function LocaleSwitch({ locale, labels }: LocaleSwitchProps) {
  const pathname = usePathname();

  return (
    <SwitchLink
      locale={locale}
      labels={labels}
      href={switchLocalePath(pathname, otherLocaleOf(locale))}
    />
  );
}

/**
 * Non-interactive placeholder for routes whose pathname is only known per
 * request (the 404 catch-all). It keeps the switch's footprint without
 * emitting a duplicate link or nav landmark in the server HTML; the real
 * switch streams in behind Suspense.
 */
export function LocaleSwitchFallback({ locale }: LocaleSwitchProps) {
  const targetLocale = otherLocaleOf(locale);

  return (
    <span
      aria-hidden="true"
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-muted select-none"
    >
      <Languages
        className="size-3.5 text-accent-bright"
        strokeWidth={1.7}
      />
      {targetLocale.toUpperCase()}
    </span>
  );
}
