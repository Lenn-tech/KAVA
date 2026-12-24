"use client";

import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onStoreChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * SSR-safe replacement for Motion's `useReducedMotion()`.
 *
 * Motion's hook reads `matchMedia` during the first client render while its
 * server snapshot is `null`, so conditionally omitting `initial` props causes
 * a hydration mismatch for users with reduced motion enabled. The server
 * snapshot here is always `false`, matching the first client render; React
 * then updates to the real preference after hydration.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
