import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "outline" | "inverse";
  size?: "sm" | "md";
  className?: string;
}

const variants = {
  default: "border border-line bg-canvas-2 text-ink-2",
  accent: "border border-ink bg-ink text-canvas",
  outline: "border border-line-strong text-ink-2",
  inverse: "border border-[#27272a] bg-[#131418] text-white/85",
};

const sizes = {
  sm: "px-2.5 py-1 text-xs",
  md: "px-3.5 py-1.5 text-[0.8rem]",
};

/** Architectural sharp tag for tech stacks, categories and metadata. */
export function Badge({ children, variant = "default", size = "sm", className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-[2px] font-mono font-medium ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}
