import { BACK_LEAF, FRONT_LEAF, MARK_VIEWBOX } from "./mark";

interface BrandMarkProps {
  className?: string;
  variant?: "solid" | "outline";
  strokeWidth?: number;
  title?: string;
}

/** Architectural wireframe / solid Hamzah mark — strictly gradient-free. */
export function BrandMark({ className = "", variant = "outline", strokeWidth = 1.25, title }: BrandMarkProps) {
  const fill = variant === "solid" ? "currentColor" : "none";
  const stroke = variant === "outline" ? "currentColor" : undefined;

  return (
    <svg
      viewBox={MARK_VIEWBOX}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path
        d={FRONT_LEAF.d}
        transform={FRONT_LEAF.transform}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? strokeWidth : undefined}
        vectorEffect={stroke ? "non-scaling-stroke" : undefined}
      />
      <path
        d={BACK_LEAF.d}
        transform={BACK_LEAF.transform}
        fill={fill}
        stroke={stroke}
        strokeWidth={stroke ? strokeWidth : undefined}
        vectorEffect={stroke ? "non-scaling-stroke" : undefined}
      />
    </svg>
  );
}
