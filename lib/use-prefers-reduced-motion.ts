"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * Hydration-safe "prefers reduced motion". Server and hydration renders both
 * see `false`; the real preference arrives in the next client render. Use it
 * whenever the value changes rendered markup (framer's `useReducedMotion`
 * reads the media query on the very first client render, which mismatches the
 * server HTML). Animation timing itself is already handled by MotionConfig.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
