import { BACK_LEAF, FRONT_LEAF, LOGO_GROUND } from "@/components/brand/mark";

interface LogoProps {
  className?: string;
  /** Accessible name; omit when a visible wordmark sits next to the logo. */
  title?: string;
  /** Optional subtle border when placed on dark aubergine backgrounds. */
  inverted?: boolean;
}

/** Official Hamzah LLC logo: crisp white two-leaf flight mark on official Aubergine (#35253F) ground. */
export default function Logo({ className = "", title, inverted = false }: LogoProps) {
  return (
    <span
      className={`relative inline-block shrink-0 ${
        inverted ? "ring-1 ring-lavender-400/35" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1000 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        role={title ? "img" : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : true}
      >
        <rect width="1000" height="1000" rx="64" fill={LOGO_GROUND} />
        <path d={FRONT_LEAF.d} fill="#FEFEFE" transform={FRONT_LEAF.transform} />
        <path d={BACK_LEAF.d} fill="#FEFEFE" transform={BACK_LEAF.transform} />
      </svg>
    </span>
  );
}
