import { BACK_LEAF, FRONT_LEAF, MARK_VIEWBOX } from "@/components/brand/mark";

interface MarkProps {
  className?: string;
  title?: string;
}

/** The Hamzah mark — two leaves in flight — drawn in the current text colour. */
export function Mark({ className, title }: MarkProps) {
  return (
    <svg
      viewBox={MARK_VIEWBOX}
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={FRONT_LEAF.d} transform={FRONT_LEAF.transform} />
      <path d={BACK_LEAF.d} transform={BACK_LEAF.transform} />
    </svg>
  );
}

/** Mark + wordmark lockup. The wordmark is always set in the Latin brand sans. */
export function Lockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark className="h-[1.15em] w-auto" />
      <span className="latin-sans text-[1em] font-semibold tracking-[-0.01em]">Hamzah</span>
    </span>
  );
}
