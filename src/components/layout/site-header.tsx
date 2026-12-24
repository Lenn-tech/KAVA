"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowDownRight, Menu, X } from "lucide-react";
import {
  LocaleSwitch,
  LocaleSwitchFallback,
} from "@/components/layout/locale-switch";
import { Logo } from "@/components/ui/logo";
import type { UiCopy } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import {
  getPrimarySectionId,
  getSectionIndex,
  sectionIds,
  type SectionId,
} from "@/lib/sections";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DESKTOP_QUERY = "(min-width: 1024px)";
const MOBILE_QUERY = "(max-width: 1023px)";

export type SiteHeaderNavItem = {
  id: SectionId;
  label: string;
  navLabel: string;
  primaryNav: boolean;
};

type SiteHeaderProps = {
  locale: Locale;
  role: string;
  tagline: string;
  nav: SiteHeaderNavItem[];
  labels: UiCopy;
};

/**
 * Next.js keeps previously visited route trees mounted but hidden. Require a
 * section to occupy layout so stale homepage markup cannot spoof the current
 * route or drive the scroll-spy.
 */
function getVisibleSection(id: SectionId): HTMLElement | null {
  const element = document.getElementById(id);
  if (!element || element.getClientRects().length === 0) return null;
  return element;
}

export function SiteHeader({
  locale,
  role,
  tagline,
  nav,
  labels,
}: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);
  const wasMenuOpenRef = useRef(false);

  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  const primaryNav = nav.filter((item) => item.primaryNav);

  // Elevation + scroll-spy, batched on requestAnimationFrame. The homepage is
  // detected by the presence of its full section registry, so project pages
  // (and the 404 page) never show a false active link.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > 16);

      const visibleSections = new Map<SectionId, HTMLElement>();
      for (const id of sectionIds) {
        const section = getVisibleSection(id);
        if (!section) {
          setActiveSection(null);
          return;
        }
        visibleSections.set(id, section);
      }

      const probe = window.innerHeight * 0.4;
      let current: SectionId = sectionIds[0];

      for (const id of sectionIds) {
        const section = visibleSections.get(id);
        if (section && section.getBoundingClientRect().top <= probe) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Client-side route transitions replace or toggle the contents of <main>;
    // re-check the active section when that happens. Attribute observation is
    // limited to mutations on <main>'s direct children so reveal animations
    // inside sections do not trigger scroll-spy work.
    const main = document.getElementById("main-content");
    const observer = main
      ? new MutationObserver((mutations) => {
          const relevant = mutations.some((mutation) => {
            if (mutation.type === "childList") return true;
            const target = mutation.target;
            return (
              target instanceof HTMLElement &&
              (target.parentElement === main ||
                sectionIds.includes(target.id as SectionId))
            );
          });
          if (relevant) onScroll();
        })
      : null;
    if (main && observer) {
      observer.observe(main, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["style", "hidden", "class", "aria-hidden"],
      });
    }

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
    };
  }, []);

  // Lock page scroll, support Escape, and move focus into the open menu.
  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusFrame = window.requestAnimationFrame(() => {
      firstMobileLinkRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.cancelAnimationFrame(focusFrame);
    };
  }, [isMenuOpen]);

  // Return focus to the menu trigger after closing.
  useEffect(() => {
    if (isMenuOpen) {
      wasMenuOpenRef.current = true;
      return;
    }

    if (!wasMenuOpenRef.current) return;
    wasMenuOpenRef.current = false;

    if (window.matchMedia(MOBILE_QUERY).matches) {
      menuButtonRef.current?.focus();
    }
  }, [isMenuOpen]);

  // Close the mobile panel if the viewport crosses into desktop.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const activePrimary = activeSection
    ? getPrimarySectionId(activeSection)
    : null;
  const isElevated = isScrolled || isMenuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500",
          isElevated
            ? "border-white/[0.06] bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="container-shell relative flex h-[72px] items-center justify-between lg:h-20">
          <Logo
            className="relative z-10"
            href={localePath(locale, "#top")}
            label={labels.logoLabel}
            onClick={() => setIsMenuOpen(false)}
          />

          <nav
            aria-label={labels.primaryNav}
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
          >
            <ul className="flex items-center gap-0.5 rounded-full border border-white/[0.06] bg-white/[0.025] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md">
              {primaryNav.map((item) => {
                const isActive = activePrimary === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={localePath(locale, `#${item.id}`)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative inline-flex h-8 items-center rounded-full px-4 text-[12.5px] font-medium tracking-[0.01em] outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-accent-bright",
                        isActive ? "text-white" : "text-muted hover:text-white",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="primary-nav-active"
                          className="absolute inset-0 rounded-full bg-white/[0.075] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                        />
                      )}
                      <span className="relative z-10">{item.navLabel}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-3">
            <span className="hidden h-9 items-center gap-2.5 rounded-full border border-white/[0.07] bg-white/[0.025] px-3.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-muted backdrop-blur-md xl:inline-flex">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_10px_2px_rgba(96,165,250,0.55)]"
              />
              {role}
            </span>

            <Suspense
              fallback={<LocaleSwitchFallback locale={locale} labels={labels} />}
            >
              <LocaleSwitch locale={locale} labels={labels} />
            </Suspense>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? labels.closeMenu : labels.openMenu}
              className="relative grid size-10 place-items-center rounded-full border border-white/[0.09] bg-white/[0.03] text-ink transition-colors duration-300 hover:border-white/[0.18] hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright lg:hidden"
            >
              <AnimatePresence initial={false} mode="wait">
                {isMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, rotate: -45 }
                    }
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, rotate: 45 }
                    }
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="grid place-items-center"
                  >
                    <X aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="open"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, rotate: 45 }
                    }
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={
                      prefersReducedMotion ? undefined : { opacity: 0, rotate: -45 }
                    }
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="grid place-items-center"
                  >
                    <Menu aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: progressScale }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-accent via-accent-bright to-accent-bright/30"
        />
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE_OUT }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-white/[0.06] bg-background/95 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label={labels.mobileNav}
              className="container-shell flex min-h-full flex-col justify-between gap-10 pb-10 pt-6 sm:pt-8"
            >
              <ul className="flex flex-col">
                {nav.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <motion.li
                      key={item.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 16 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.45,
                        delay: prefersReducedMotion ? 0 : 0.06 + index * 0.06,
                        ease: EASE_OUT,
                      }}
                      className="border-b border-white/[0.06]"
                    >
                      <a
                        ref={index === 0 ? firstMobileLinkRef : undefined}
                        href={localePath(locale, `#${item.id}`)}
                        onClick={() => setIsMenuOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className="group flex items-center justify-between gap-4 rounded-xl py-5 outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span
                            className={cn(
                              "font-mono text-[10px] tracking-[0.18em]",
                              isActive ? "text-accent-bright" : "text-faint",
                            )}
                          >
                            {getSectionIndex(item.id)}
                          </span>
                          <span
                            className={cn(
                              "text-[2rem] font-medium leading-none tracking-[-0.045em] transition-colors duration-300 sm:text-[2.5rem]",
                              isActive
                                ? "text-white"
                                : "text-muted group-hover:text-white",
                            )}
                          >
                            {item.label}
                          </span>
                        </span>
                        <ArrowDownRight
                          aria-hidden="true"
                          className="size-5 text-faint transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent-bright"
                          strokeWidth={1.5}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : 0.5,
                  ease: EASE_OUT,
                }}
                className="space-y-4"
              >
                <p className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent-bright shadow-[0_0_10px_2px_rgba(96,165,250,0.55)]"
                  />
                  {role}
                </p>
                <p className="max-w-xs text-sm leading-relaxed text-muted">
                  {tagline}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
