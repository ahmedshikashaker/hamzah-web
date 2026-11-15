import Link from "next/link";
import { ReactNode } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { SplitWords } from "@/components/motion/SplitWords";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  back?: { href: string; label: string };
  aside?: ReactNode;
}

/**
 * Shared architectural opening for inner routes — aligned to the 1320px Swiss
 * blueprint spine directly below the fixed 64px top bar. Strictly zero gradients.
 */
export function PageHero({ eyebrow, title, subtitle, children, back, aside }: PageHeroProps) {
  return (
    <section className="pt-16">
      <div className="shell">
        <div className="relative overflow-hidden border-x border-b border-line bg-canvas">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          <BrandMark
            variant="outline"
            strokeWidth={1}
            className="pointer-events-none absolute -end-24 top-10 hidden w-[420px] max-w-none text-ink/[0.04] lg:block rtl:-scale-x-100"
          />

          {back ? (
            <div className="border-b border-line bg-canvas-2 px-6 py-3 sm:px-10 lg:px-14">
              <Link
                href={back.href}
                className="group inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-ink"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-line bg-surface transition-colors group-hover:border-ink group-hover:text-ink">
                  <ArrowRightIcon
                    size={12}
                    className="rotate-180 transition-transform group-hover:-translate-x-0.5 rtl:rotate-0 rtl:group-hover:translate-x-0.5"
                  />
                </span>
                <span>{back.label}</span>
              </Link>
            </div>
          ) : null}

          <div className="grid lg:grid-cols-12">
            <div
              className={`relative p-6 sm:p-10 lg:p-14 ${
                aside ? "lg:col-span-7 lg:border-e lg:border-line" : "lg:col-span-12"
              }`}
            >
              <p className="fade-rise" style={{ "--d": "40ms" } as React.CSSProperties}>
                <Eyebrow>{eyebrow}</Eyebrow>
              </p>
              <h1 className="display-3 mt-5 max-w-4xl text-ink">
                <SplitWords text={title} baseDelay={80} />
              </h1>
              {subtitle ? (
                <p
                  className="fade-rise lead mt-5 max-w-2xl text-muted"
                  style={{ "--d": "260ms" } as React.CSSProperties}
                >
                  {subtitle}
                </p>
              ) : null}
              {children ? (
                <div
                  className="fade-rise mt-8 flex flex-wrap items-center gap-3"
                  style={{ "--d": "340ms" } as React.CSSProperties}
                >
                  {children}
                </div>
              ) : null}
            </div>

            {aside ? (
              <div
                className="fade-rise flex flex-col justify-center border-t border-line bg-canvas-2 p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:p-12"
                style={{ "--d": "380ms" } as React.CSSProperties}
              >
                {aside}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
