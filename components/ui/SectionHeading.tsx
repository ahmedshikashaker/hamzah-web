import { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

interface EyebrowProps {
  children: ReactNode;
  index?: string;
  tone?: "default" | "inverse";
  className?: string;
}

/** Institutional coordinate label accented with Hamzah Brand Gold & Plum. */
export function Eyebrow({ children, index, tone = "default", className = "" }: EyebrowProps) {
  const color = tone === "inverse" ? "text-lavender-300" : "text-muted";
  const numColor = tone === "inverse" ? "text-gold-400" : "text-accent-text";
  const squareColor = tone === "inverse" ? "bg-gold-400" : "bg-plum-700 dark:bg-gold-400";
  return (
    <span className={`eyebrow inline-flex items-center gap-2.5 ${color} ${className}`}>
      <span aria-hidden="true" className={`inline-block h-1.5 w-1.5 ${squareColor}`} />
      {index ? (
        <>
          <span className={`tabular font-bold ${numColor}`}>{index}</span>
          <span aria-hidden="true" className="opacity-45">/</span>
        </>
      ) : null}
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
  titleId?: string;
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
  const leadColor = tone === "inverse" ? "text-night-300" : "text-muted";

  return (
    <div
      className={`grid gap-6 ${aside || lead ? "lg:grid-cols-12 lg:items-end lg:gap-10" : ""} ${
        centered ? "text-center" : ""
      } ${className}`}
    >
      <div className={aside || lead ? "lg:col-span-7" : "lg:col-span-10"}>
        {eyebrow ? (
          <Reveal variant="fade-up" distance={10} className="mb-4">
            <Eyebrow index={index} tone={tone}>
              {eyebrow}
            </Eyebrow>
          </Reveal>
        ) : null}
        <Reveal variant="fade-up" delay={0.04} distance={18}>
          <Tag id={titleId} className={`display-2 ${titleColor} ${titleClassName}`}>
            {title}
          </Tag>
        </Reveal>
      </div>

      {lead || aside ? (
        <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:justify-between">
          {lead ? (
            <Reveal variant="fade-up" delay={0.08} distance={14} className="w-full">
              <p className={`text-[0.98rem] leading-relaxed ${leadColor}`}>{lead}</p>
            </Reveal>
          ) : null}
          {aside ? (
            <Reveal variant="fade-up" delay={0.12} distance={12} className="shrink-0 lg:self-end">
              {aside}
            </Reveal>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
