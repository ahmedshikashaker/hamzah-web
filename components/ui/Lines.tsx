import type { CSSProperties, ElementType, ReactNode } from "react";

interface LinesProps {
  /** One entry per line. Each rises out of its own mask. */
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  id?: string;
  /** "load": animate on first paint (CSS only). "scroll": when it enters the viewport. */
  when?: "load" | "scroll";
  /** Delay before the first line, in ms. */
  delay?: number;
}

/**
 * Display type that arrives line by line. Line breaks are set by hand —
 * headlines are composed, not left to wrap.
 */
export function Lines({ lines, as: Tag = "h2", className = "", id, when = "scroll", delay = 0 }: LinesProps) {
  return (
    <Tag id={id} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="mask">
          <span
            className={when === "load" ? "rise" : undefined}
            data-reveal={when === "scroll" ? "line" : undefined}
            style={{ "--i": index, "--d": `${delay}ms` } as CSSProperties}
          >
            {line}{" "}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** The arrow used in links; mirrored automatically in RTL. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`arrow inline-block shrink-0 ${className}`}
      width="1.05em"
      height="0.7em"
      viewBox="0 0 21 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M0 7h19M13.5 1.5L19 7l-5.5 5.5" />
    </svg>
  );
}

/** Points down the page. Vertical, so it is not mirrored in RTL. */
export function ArrowDown({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`arrow-down inline-block shrink-0 ${className}`}
      width="0.7em"
      height="1.05em"
      viewBox="0 0 14 21"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M7 0v19M1.5 13.5L7 19l5.5-5.5" />
    </svg>
  );
}

export function ArrowOut({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`inline-block shrink-0 ${className}`}
      width="0.72em"
      height="0.72em"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M2 10L10 2M3.5 2H10v6.5" />
    </svg>
  );
}
