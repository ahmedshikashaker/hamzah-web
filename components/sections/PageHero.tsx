import Link from "next/link";
import { ReactNode } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { SplitWords } from "@/components/motion/SplitWords";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Primary actions under the subtitle. */
  children?: ReactNode;
  back?: { href: string; label: string };
  /** Right-hand column on wide screens (index, facts, media). */
  aside?: ReactNode;
}

/** Shared opening for inner pages — editorial, left-aligned, CSS-animated (no hydration wait). */
export function PageHero({ eyebrow, title, subtitle, children, back, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-40 lg:pb-24 lg:pt-48">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-lines mask-radial absolute inset-0 opacity-80" />
        <div className="absolute -top-56 start-[-8%] h-[600px] w-[600px] rounded-full bg-lavender-400/20 blur-[130px] dark:bg-lavender-400/14" />
        <div className="absolute -top-24 end-[-10%] h-[460px] w-[460px] rounded-full bg-gold-400/12 blur-[120px] dark:bg-gold-400/8" />
        <BrandMark
          variant="outline"
          strokeWidth={1}
          className="absolute -end-32 top-24 hidden w-[560px] max-w-none text-plum-700/[0.08] lg:block dark:text-white/[0.06] rtl:-scale-x-100"
        />
      </div>

      <div className="shell relative">
        {back ? (
          <Link
            href={back.href}
            className="fade-rise group mb-10 inline-flex items-center gap-2 rounded-full text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line transition-colors group-hover:border-line-strong">
              <ArrowRightIcon size={14} className="rotate-180 transition-transform group-hover:-translate-x-0.5 rtl:rotate-0 rtl:group-hover:translate-x-0.5" />
            </span>
            {back.label}
          </Link>
        ) : null}

        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className={aside ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-10"}>
            <p className="fade-rise" style={{ "--d": "40ms" } as React.CSSProperties}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </p>
            <h1 className="display-3 mt-6 text-ink">
              <SplitWords text={title} baseDelay={100} />
            </h1>
            {subtitle ? (
              <p className="fade-rise lead mt-6 max-w-2xl text-muted" style={{ "--d": "320ms" } as React.CSSProperties}>
                {subtitle}
              </p>
            ) : null}
            {children ? (
              <div className="fade-rise mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "420ms" } as React.CSSProperties}>
                {children}
              </div>
            ) : null}
          </div>
          {aside ? (
            <div className="fade-rise lg:col-span-5 xl:col-span-4" style={{ "--d": "480ms" } as React.CSSProperties}>
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
