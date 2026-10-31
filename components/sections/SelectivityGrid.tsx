"use client";

import { m } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

const TOTAL = 100;
const SELECTED = new Set([23, 58, 86]);

/**
 * Visual proof for "only the top 3% make it through": a field of 100
 * candidates dims until three remain.
 */
export function SelectivityGrid() {
  return (
    <m.div
      aria-hidden="true"
      className="grid grid-cols-10 gap-2.5 sm:gap-3"
      initial="all"
      whileInView="selected"
      viewport={{ once: true, amount: 0.5 }}
    >
      {Array.from({ length: TOTAL }, (_, i) => {
        const chosen = SELECTED.has(i);
        return (
          <m.span
            key={i}
            className="aspect-square rounded-full"
            variants={{
              all: { opacity: 0.9, scale: 1, backgroundColor: "rgba(255,255,255,0.55)" },
              selected: chosen
                ? {
                    opacity: 1,
                    scale: 1.35,
                    backgroundColor: "#FFB951",
                    boxShadow: "0 0 18px rgba(255,185,81,0.75)",
                    transition: { delay: 1.1, duration: 0.6, ease: EASE_OUT_EXPO },
                  }
                : {
                    opacity: 1,
                    scale: 0.8,
                    backgroundColor: "rgba(255,255,255,0.12)",
                    transition: { delay: 0.25 + ((i * 37) % TOTAL) / 140, duration: 0.5, ease: EASE_OUT_EXPO },
                  },
            }}
          />
        );
      })}
    </m.div>
  );
}
