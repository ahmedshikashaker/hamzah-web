"use client";

import { m, type Variants } from "framer-motion";
import { useDirectionSign } from "@/components/providers/LocaleProvider";
import { EASE_OUT_EXPO } from "@/lib/motion";

export type RevealVariant = "fade-up" | "fade-down" | "fade-start" | "fade-end" | "fade" | "scale" | "blur-up";

type RevealTag = "div" | "section" | "li" | "span" | "article" | "header" | "p" | "figure" | "ul" | "ol";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  /** Seconds. */
  delay?: number;
  /** Seconds. */
  duration?: number;
  /** Pixels travelled on entrance. */
  distance?: number;
  once?: boolean;
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
  as?: RevealTag;
  id?: string;
  style?: React.CSSProperties;
}

export function buildRevealVariants(
  variant: RevealVariant,
  distance: number,
  sign: 1 | -1,
  timing?: { duration?: number; delay?: number },
): Variants {
  const hidden: Record<string, number | string> = { opacity: 0 };
  if (variant === "fade-up" || variant === "blur-up") hidden.y = distance;
  if (variant === "fade-down") hidden.y = -distance;
  if (variant === "fade-start") hidden.x = -distance * sign;
  if (variant === "fade-end") hidden.x = distance * sign;
  if (variant === "scale") hidden.scale = 0.94;
  if (variant === "blur-up") hidden.filter = "blur(10px)";

  const show: Record<string, number | string> = { opacity: 1, x: 0, y: 0, scale: 1 };
  if (variant === "blur-up") show.filter = "blur(0px)";

  return {
    hidden,
    show: {
      ...show,
      transition: { duration: timing?.duration ?? 0.8, delay: timing?.delay ?? 0, ease: EASE_OUT_EXPO },
    },
  };
}

/** Scroll-triggered entrance. Mirrors horizontal motion automatically in RTL. */
export function Reveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  duration = 0.8,
  distance = 28,
  once = true,
  amount = 0.25,
  as = "div",
  id,
  style,
}: RevealProps) {
  const sign = useDirectionSign();
  const Component = m[as] as typeof m.div;

  return (
    <Component
      id={id}
      data-reveal=""
      className={className}
      style={style}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={buildRevealVariants(variant, distance, sign, { duration, delay })}
    >
      {children}
    </Component>
  );
}
