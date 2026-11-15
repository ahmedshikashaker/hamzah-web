"use client";

import { useReducedMotion } from "framer-motion";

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
      className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-[#9f8cb3] transition-colors hover:text-[#f6f1fb]"
    >
      <span>{label}</span>
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[#2f213f] bg-[#1d1427] transition-colors group-hover:border-[#ffb951] group-hover:bg-[#ffb951] group-hover:text-[#1e1425]">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </span>
    </button>
  );
}
