import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "outline" | "inverse";
  size?: "sm" | "md";
  className?: string;
}

const variants = {
  default: "bg-ink/[0.05] text-ink-2 ring-1 ring-inset ring-line",
  accent: "bg-plum-700/[0.07] text-accent-text ring-1 ring-inset ring-plum-700/15 dark:bg-gold-400/10 dark:ring-gold-400/20",
  outline: "text-ink-2 ring-1 ring-inset ring-line-strong",
  inverse: "bg-white/[0.07] text-white/80 ring-1 ring-inset ring-white/12",
};

const sizes = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3.5 py-1.5 text-[0.8rem]",
};

/** Compact tag for tech stacks, categories and metadata. */
export function Badge({ children, variant = "default", size = "sm", className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}
