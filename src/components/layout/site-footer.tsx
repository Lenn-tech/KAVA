import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { localePath, type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

type SiteFooterProps = {
  locale: Locale;
  role: string;
  rights: string;
  backToTop: string;
  logoLabel: string;
};

export function SiteFooter({
  locale,
  role,
  rights,
  backToTop,
  logoLabel,
}: SiteFooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-background/40">
      <div className="container-shell flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <Logo
            href={localePath(locale, "#top")}
            label={logoLabel}
            markClassName="size-8"
            wordmarkClassName="text-sm"
          />
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/10 sm:block" />
          <p className="text-[13px] text-muted">{role}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[12px] text-faint">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. {rights}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 rounded-md font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            {backToTop}
            <ArrowUp
              aria-hidden="true"
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
