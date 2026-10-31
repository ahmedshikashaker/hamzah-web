"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface ParsedValue {
  prefix: string;
  value: number;
  decimals: number;
  grouped: boolean;
  suffix: string;
}

/** Splits "1,000+", "+80", "24h", "98%" into animatable parts. "24/7" stays static. */
function parseValue(raw: string): ParsedValue | null {
  if (raw.includes("/")) return null;
  const match = raw.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, number, suffix] = match;
  const decimals = number.includes(".") ? number.split(".")[1].length : 0;
  return { prefix, value: Number(number.replace(/,/g, "")), decimals, grouped: number.includes(","), suffix };
}

function format(n: number, parsed: ParsedValue) {
  const fixed = n.toFixed(parsed.decimals);
  const [int, frac] = fixed.split(".");
  const intPart = parsed.grouped ? Number(int).toLocaleString("en-US") : int;
  return `${parsed.prefix}${intPart}${frac ? `.${frac}` : ""}${parsed.suffix}`;
}

interface CountUpProps {
  value: string;
  /** Starting number (defaults to 0). Use a higher number to count down. */
  from?: number;
  duration?: number;
  className?: string;
}

/**
 * Animates a stat when it scrolls into view. The server renders the final
 * value (SEO, no-JS); the animated digits are aria-hidden and screen readers
 * get the real figure.
 */
export function CountUp({ value, from = 0, duration = 1.8, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const parsed = parseValue(value);
  const animatable = parsed !== null && !reduceMotion;

  // Park the digits at the start value as soon as we hydrate (still off-screen or hidden).
  useEffect(() => {
    if (!animatable || !ref.current || !parsed) return;
    ref.current.textContent = format(from, parsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animatable]);

  useEffect(() => {
    if (!animatable || !inView || !parsed) return;
    const node = ref.current;
    const controls = animate(from, parsed.value, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => {
        if (node) node.textContent = format(latest, parsed);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animatable, inView]);

  return (
    <span className={className}>
      <span ref={ref} aria-hidden="true" className="tabular">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
