interface GridCrosshairProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}

const POS_MAP: Record<NonNullable<GridCrosshairProps["position"]>, string> = {
  "top-left": "-top-[5px] -start-[5px]",
  "top-right": "-top-[5px] -end-[5px]",
  "bottom-left": "-bottom-[5px] -start-[5px]",
  "bottom-right": "-bottom-[5px] -end-[5px]",
};

/** Precision 9×9px Swiss architectural registration crosshair (+). */
export function GridCrosshair({ position = "top-left", className = "" }: GridCrosshairProps) {
  return (
    <svg
      aria-hidden="true"
      width="9"
      height="9"
      viewBox="0 0 9 9"
      fill="none"
      className={`pointer-events-none absolute z-20 text-line-strong ${POS_MAP[position]} ${className}`}
    >
      <path d="M4.5 0V9M0 4.5H9" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
