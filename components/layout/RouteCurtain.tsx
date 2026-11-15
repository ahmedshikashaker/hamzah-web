"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Between pages an aubergine curtain lifts off the new one, edged in gold like
 * first light. The very first load is left alone so nothing delays paint.
 */
export function RouteCurtain() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.remove("is-running");
    void el.offsetWidth; // restart the animation
    el.classList.add("is-running");
  }, [pathname]);

  return <div ref={ref} className="curtain" aria-hidden="true" />;
}
