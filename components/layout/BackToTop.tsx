"use client";

import { useReducedMotion } from "framer-motion";

/** Returns to the top and moves focus to the main landmark for keyboard users. */
export function BackToTop({ label }: { label: string }) {
  const reduceMotion = useReducedMotion();

  const onClick = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-3 rounded-full text-sm font-medium text-white/70 transition-colors hover:text-white"
    >
      {label}
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-[transform,border-color,background-color] duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:border-gold-400/60 group-hover:bg-gold-400 group-hover:text-night-900">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
    </button>
  );
}
