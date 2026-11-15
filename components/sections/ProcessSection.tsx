"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface Step {
  step: string;
  title: string;
  description: string;
}

interface ProcessSectionProps {
  steps: Step[];
  labels: { badge: string; title: string; cta: string };
  ctaHref: string;
}

/** Sticky Swiss deployment protocol ledger with solid monochrome rail progression. */
export function ProcessSection({ steps, labels, ctaHref }: ProcessSectionProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.72", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length + 0.12)));
    setActive(next);
  });

  return (
    <div className="grid lg:grid-cols-12">
      {/* Left 5-Column Sticky Protocol Header */}
      <div className="border-b border-line p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e lg:p-14">
        <div className="lg:sticky lg:top-28">
          <Reveal distance={12}>
            <Eyebrow index="05">{labels.badge}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="process-title" className="display-2 mt-4 text-ink">
              {labels.title}
            </h2>
          </Reveal>

          <div className="mt-10 hidden items-end gap-3 border-t border-line pt-8 lg:flex" aria-hidden="true">
            <div className="relative h-[6.5rem] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={active}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                  className="block font-mono text-[6.5rem] font-bold leading-none tracking-[-0.06em] text-accent-text tabular"
                >
                  {steps[active]?.step}
                </m.span>
              </AnimatePresence>
            </div>
            <span className="mb-3 font-mono text-sm text-muted">
              / {steps[steps.length - 1]?.step}
            </span>
          </div>

          <Reveal delay={0.12} className="mt-8">
            <Button href={ctaHref} size="lg" arrow>
              {labels.cta}
            </Button>
          </Reveal>
        </div>
      </div>

      {/* Right 7-Column Step Ledger */}
      <ol ref={listRef} className="relative divide-y divide-line lg:col-span-7">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-0 w-[3px] bg-line"
        />
        <m.span
          aria-hidden="true"
          style={{ scaleY: reduceMotion ? 1 : fill }}
          className="pointer-events-none absolute inset-y-0 start-0 w-[3px] origin-top bg-primary"
        />
        {steps.map((step, i) => {
          const reached = i <= active;
          return (
            <li
              key={step.step}
              className={`grid grid-cols-[56px_1fr] gap-5 p-6 transition-colors duration-300 sm:gap-7 sm:p-10 ${
                i === active ? "bg-surface" : "bg-canvas"
              }`}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-[2px] border font-mono text-xs font-bold tabular transition-colors duration-300 ${
                  reached
                    ? "border-primary bg-primary text-on-primary"
                    : "border-line bg-canvas-2 text-muted"
                }`}
              >
                {step.step}
              </span>
              <Reveal variant="fade-start" distance={18}>
                <h3
                  className={`text-xl font-bold tracking-[-0.02em] sm:text-2xl ${
                    reached ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-[0.96rem] leading-relaxed text-muted">
                  {step.description}
                </p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
