"use client";

import { m } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

const TOTAL = 100;
const SELECTED = new Set([23, 58, 86]);

/**
 * Architectural 10x10 candidate matrix demonstrating Top 3% selectivity:
 * 97 cells dim to muted aubergine while the Top 3 illuminate in Official Brand Gold (#FFB951).
 */
export function SelectivityGrid() {
  return (
    <m.div
      aria-hidden="true"
      className="grid grid-cols-10 gap-2"
      initial="all"
      whileInView="selected"
      viewport={{ once: true, amount: 0.5 }}
    >
      {Array.from({ length: TOTAL }, (_, i) => {
        const chosen = SELECTED.has(i);
        return (
          <m.span
            key={i}
            className="aspect-square rounded-[1px]"
            variants={{
              all: { opacity: 0.85, scale: 1, backgroundColor: "rgba(214, 192, 232, 0.45)" },
              selected: chosen
                ? {
                    opacity: 1,
                    scale: 1.25,
                    backgroundColor: "#FFB951",
                    transition: { delay: 1.0, duration: 0.5, ease: EASE_OUT_EXPO },
                  }
                : {
                    opacity: 1,
                    scale: 0.82,
                    backgroundColor: "rgba(214, 192, 232, 0.14)",
                    transition: { delay: 0.2 + ((i * 37) % TOTAL) / 150, duration: 0.45, ease: EASE_OUT_EXPO },
                  },
            }}
          />
        );
      })}
    </m.div>
  );
}
