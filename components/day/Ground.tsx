import type { CSSProperties, ReactNode } from "react";

type Tone = "light" | "dark";

interface GroundProps {
  /** Solid colour of the page at this point in the day. */
  color: string;
  tone: Tone;
  /** Clock time this section sits at, "HH:MM". Drives the horizon clock. */
  time?: string;
  /** Mark the first section of a page so the header can match it before JS runs. */
  first?: boolean;
  as?: "section" | "div" | "footer" | "header";
  id?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}

/**
 * A stretch of the day. Each one names the ground colour the page should have
 * while it is on screen; DayController cross-fades the whole page between
 * them. Without JS every section simply paints its own ground.
 */
export function Ground({
  color,
  tone,
  time,
  first,
  as: Tag = "section",
  id,
  className = "",
  style,
  children,
  ...aria
}: GroundProps) {
  return (
    <Tag
      id={id}
      data-ground={color}
      data-tone={tone}
      data-time={time}
      data-first={first ? "" : undefined}
      className={`ground relative ${className}`}
      style={{ "--g": color, ...style } as CSSProperties}
      {...aria}
    >
      {children}
    </Tag>
  );
}

/** Grounds used outside the product hours. */
export const GROUNDS = {
  night: "#1a1021",
  aubergine: "#35253f",
  plum: "#4a1f6e",
  paper: "#f6f1e9",
  dawn: "#fbe6c9",
  gold: "#ffb951",
} as const;
