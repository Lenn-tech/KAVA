"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { ContactCopy } from "@/lib/content";
import { cn } from "@/lib/utils";

type CopyStatus = "idle" | "copied" | "error";

type CopyEmailButtonProps = {
  email: string;
  labels: ContactCopy["copyEmail"];
  className?: string;
};

async function writeToClipboard(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Clipboard copy failed");
  }
}

/** Copies the owner's real email address and announces the result. */
export function CopyEmailButton({
  email,
  labels,
  className,
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await writeToClipboard(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
    }
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2400);
  };

  const isCopied = status === "copied";
  const isError = status === "error";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "group relative inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-6 text-[13.5px] font-medium tracking-[-0.01em] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm transition-[translate,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-white/[0.18] hover:bg-white/[0.06] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-[50px] sm:px-7 sm:text-sm",
          className,
        )}
      >
        {isCopied ? (
          <Check
            aria-hidden="true"
            className="size-4 text-accent-bright"
            strokeWidth={1.8}
          />
        ) : (
          <Copy
            aria-hidden="true"
            className="size-4 text-accent-bright"
            strokeWidth={1.8}
          />
        )}
        <span>
          {isCopied ? labels.copied : isError ? labels.error : labels.idle}
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {isCopied
          ? labels.announcementCopied
          : isError
            ? labels.announcementError
            : ""}
      </span>
    </>
  );
}
