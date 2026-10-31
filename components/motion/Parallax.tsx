"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  /** Max vertical travel in px across the element's pass through the viewport. */
  offset?: number;
  /** Optional scale applied at the start of the pass, easing to 1. */
  scaleFrom?: number;
}

/** Scroll-linked drift for imagery and decorative layers. */
export function Parallax({ children, className, offset = 60, scaleFrom }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [scaleFrom ?? 1, 1]);

  return (
    <m.div
      ref={ref}
      className={className}
      style={reduceMotion ? undefined : { y, ...(scaleFrom ? { scale } : {}) }}
    >
      {children}
    </m.div>
  );
}
