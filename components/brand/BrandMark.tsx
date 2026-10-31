import { BACK_LEAF, FRONT_LEAF, MARK_VIEWBOX } from "./mark";

interface BrandMarkProps {
  className?: string;
  /** solid = currentColor fill · outline = hairline stroke · gradient = brand gold→lavender. */
  variant?: "solid" | "outline" | "gradient";
  /** Required for the gradient variant so several marks can share a page. */
  id?: string;
  strokeWidth?: number;
  title?: string;
}

/** The two-leaf Hamzah mark without its square ground — for decorative brand moments. */
export function BrandMark({ className = "", variant = "solid", id = "hz-mark", strokeWidth = 2, title }: BrandMarkProps) {
  const gradientId = `${id}-gradient`;
  const fill = variant === "gradient" ? `url(#${gradientId})` : variant === "solid" ? "currentColor" : "none";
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
      {variant === "gradient" ? (
        <defs>
          <linearGradient id={gradientId} x1="120" y1="700" x2="884" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFB951" />
            <stop offset="0.55" stopColor="#E7A6C0" />
            <stop offset="1" stopColor="#A76FD9" />
          </linearGradient>
        </defs>
      ) : null}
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
