"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

// Animation features are code-split and fetched right after hydration.
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
