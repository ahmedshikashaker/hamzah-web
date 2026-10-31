interface MarqueeProps {
  children: React.ReactNode;
  className?: string;
  trackClassName?: string;
  /** Seconds per loop. */
  duration?: number;
  label?: string;
}

/**
 * Seamless CSS marquee (no JS). The track holds two copies of the items and
 * slides by half its width. Pauses on hover/focus, reverses in RTL, and stops
 * entirely for reduced-motion users.
 */
export function Marquee({ children, className = "", trackClassName = "", duration = 40, label }: MarqueeProps) {
  return (
    <div
      dir="ltr"
      className={`marquee group relative overflow-hidden mask-fade-x ${className}`}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      aria-label={label}
      role={label ? "region" : undefined}
    >
      <div className={`marquee-track flex w-max ${trackClassName}`}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
