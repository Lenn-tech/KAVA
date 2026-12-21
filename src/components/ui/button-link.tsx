import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
};

function needsNativeAnchor(
  href: string,
  target?: string,
  download?: unknown,
) {
  return (
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("//") ||
    target === "_blank" ||
    download !== undefined
  );
}

/**
 * Link styled as a call-to-action. Hash, mail, and external destinations use a
 * native anchor; internal routes use `next/link` for client-side navigation.
 */
export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  target,
  download,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    "group relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 text-[13.5px] font-medium tracking-[-0.01em] transition-[translate,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-[50px] sm:px-7 sm:text-sm",
    variant === "primary"
      ? "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_14px_34px_-14px_rgba(37,99,235,0.95)] hover:-translate-y-0.5 hover:bg-[#2c6cf2] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_20px_42px_-16px_rgba(37,99,235,1)] active:translate-y-0 active:bg-[#1f58d8]"
      : "border border-white/[0.09] bg-white/[0.03] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-white/[0.06] active:translate-y-0",
    className,
  );

  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="btn-sheen pointer-events-none absolute inset-0 rounded-full"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  const sharedProps = {
    href,
    className: classes,
    target,
    download,
    ...props,
  };

  if (needsNativeAnchor(href, target, download)) {
    return <a {...sharedProps}>{content}</a>;
  }

  return <Link {...sharedProps}>{content}</Link>;
}
