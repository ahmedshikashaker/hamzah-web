import { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

interface EyebrowProps {
  children: ReactNode;
  /** Optional section index, e.g. "01". */
  index?: string;
  tone?: "default" | "inverse";
  className?: string;
}

/** Section label: hairline + mono caps. Replaces the generic pill badge. */
export function Eyebrow({ children, index, tone = "default", className = "" }: EyebrowProps) {
  const color = tone === "inverse" ? "text-gold-300" : "text-accent-text";
  return (
    <span className={`eyebrow inline-flex items-center gap-3 ${color} ${className}`}>
      {index ? <span className="tabular opacity-70">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-50" />
      <span>{children}</span>
    </span>
  );
}

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  index?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  tone?: "default" | "inverse";
  as?: "h1" | "h2";
  className?: string;
  titleClassName?: string;
  /** id for the heading element (pair with aria-labelledby on the section). */
  titleId?: string;
  /** Rendered beside the title on wide screens (e.g. a "view all" link). */
  aside?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  lead,
  align = "start",
  tone = "default",
  as: Tag = "h2",
  className = "",
  titleClassName = "",
  titleId,
  aside,
}: SectionHeadingProps) {
  const centered = align === "center";
  const titleColor = tone === "inverse" ? "text-white" : "text-ink";
  const leadColor = tone === "inverse" ? "text-white/70" : "text-muted";

  return (
    <div
      className={`flex flex-col gap-8 ${aside ? "lg:flex-row lg:items-end lg:justify-between" : ""} ${
        centered ? "items-center text-center" : ""
      } ${className}`}
    >
      <div className={`max-w-3xl ${centered ? "mx-auto" : ""}`}>
        {eyebrow ? (
          <Reveal variant="fade-up" distance={12} className="mb-5">
            <Eyebrow index={index} tone={tone}>
              {eyebrow}
            </Eyebrow>
          </Reveal>
        ) : null}
        <Reveal variant="fade-up" delay={0.06} distance={22}>
          <Tag id={titleId} className={`display-2 ${titleColor} ${titleClassName}`}>{title}</Tag>
        </Reveal>
        {lead ? (
          <Reveal variant="fade-up" delay={0.12} distance={18}>
            <p className={`lead mt-5 max-w-2xl ${leadColor} ${centered ? "mx-auto" : ""}`}>{lead}</p>
          </Reveal>
        ) : null}
      </div>
      {aside ? (
        <Reveal variant="fade-up" delay={0.16} distance={14} className="shrink-0">
          {aside}
        </Reveal>
      ) : null}
    </div>
  );
}
