"use client";

import { m } from "framer-motion";
import { useDirectionSign } from "@/components/providers/LocaleProvider";
import { buildRevealVariants, type RevealVariant } from "./Reveal";

type StaggerTag = "div" | "ul" | "ol" | "section" | "dl";
type ItemTag = "div" | "li" | "article" | "span" | "dd" | "dt";

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds between children. */
  stagger?: number;
  /** Seconds before the first child. */
  delay?: number;
  amount?: number;
  as?: StaggerTag;
}

/** Orchestrates a staggered entrance for its <StaggerItem> children. */
export function Stagger({ children, className, stagger = 0.08, delay = 0, amount = 0.2, as = "div" }: StaggerProps) {
  const Component = m[as] as typeof m.div;
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Component>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  distance?: number;
  duration?: number;
  as?: ItemTag;
  style?: React.CSSProperties;
}

export function StaggerItem({
  children,
  className,
  variant = "fade-up",
  distance = 24,
  duration = 0.75,
  as = "div",
  style,
}: StaggerItemProps) {
  const sign = useDirectionSign();
  const Component = m[as] as typeof m.div;
  return (
    <Component
      data-reveal=""
      className={className}
      style={style}
      variants={buildRevealVariants(variant, distance, sign, { duration })}
    >
      {children}
    </Component>
  );
}
