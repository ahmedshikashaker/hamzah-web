"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

interface ScrollApi {
  /** Lock page scroll while an overlay (menu, film) is open. */
  lock: (locked: boolean) => void;
  scrollTo: (target: string | number, immediate?: boolean) => void;
}

const ScrollContext = createContext<ScrollApi>({ lock: () => {}, scrollTo: () => {} });

export const useScrollApi = () => useContext(ScrollContext);

/** Inertia scrolling (Lenis). Skipped entirely for reduced-motion users. */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.105,
      wheelMultiplier: 0.95,
      anchors: { offset: -72 },
      stopInertiaOnNavigate: true,
    });
    lenis.current = instance;
    return () => {
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  // A new page starts at the top, without the previous page's momentum.
  useEffect(() => {
    if (window.location.hash) return;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  const [api] = useState<ScrollApi>(() => ({
    lock(locked) {
      if (locked) lenis.current?.stop();
      else lenis.current?.start();
      document.documentElement.style.overflow = locked ? "hidden" : "";
    },
    scrollTo(target, immediate) {
      if (lenis.current) lenis.current.scrollTo(target, { immediate, offset: -72 });
      else if (typeof target === "number") window.scrollTo({ top: target });
      else document.querySelector(target)?.scrollIntoView({ block: "start" });
    },
  }));

  return <ScrollContext.Provider value={api}>{children}</ScrollContext.Provider>;
}
