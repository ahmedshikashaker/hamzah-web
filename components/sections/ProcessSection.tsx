"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Magnetic } from "@/components/motion/Magnetic";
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

/** Sticky narrative + a timeline whose rail fills as the visitor scrolls. */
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
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Reveal distance={12}>
            <Eyebrow index="02">{labels.badge}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="process-title" className="display-2 mt-5 text-ink">
              {labels.title}
            </h2>
          </Reveal>

          <div className="mt-10 hidden items-end gap-3 lg:flex" aria-hidden="true">
            <div className="relative h-[7.5rem] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.span
                  key={active}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  className="text-headline-gradient block text-[7.5rem] font-extrabold leading-none tracking-[-0.06em] tabular"
                >
                  {steps[active]?.step}
                </m.span>
              </AnimatePresence>
            </div>
            <span className="mb-4 font-mono text-sm text-muted">/ {steps[steps.length - 1]?.step}</span>
          </div>

          <Reveal delay={0.12} className="mt-10">
            <Magnetic>
              <Button href={ctaHref} size="lg" arrow>
                {labels.cta}
              </Button>
            </Magnetic>
          </Reveal>
        </div>
      </div>

      <ol ref={listRef} className="relative lg:col-span-7">
        <span aria-hidden="true" className="absolute bottom-6 start-[27px] top-6 w-px bg-line-strong" />
        <m.span
          aria-hidden="true"
          style={{ scaleY: reduceMotion ? 1 : fill }}
          className="absolute bottom-6 start-[27px] top-6 w-px origin-top bg-gradient-to-b from-gold-400 via-gold-400 to-lavender-400"
        />
        {steps.map((step, i) => {
          const reached = i <= active;
          return (
            <li key={step.step} className="relative grid grid-cols-[56px_1fr] gap-5 pb-8 last:pb-0 sm:gap-7">
              <span
                className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border font-mono text-sm font-semibold transition-[background-color,border-color,color,box-shadow] duration-500 ${
                  reached
                    ? "border-gold-400 bg-gold-400 text-night-900 shadow-[0_0_0_7px_rgba(255,185,81,0.16)]"
                    : "border-line-strong bg-canvas text-muted"
                }`}
              >
                {step.step}
              </span>
              <Reveal
                variant="fade-start"
                distance={24}
                className={`-mt-3.5 rounded-[28px] border p-6 transition-[background-color,border-color,box-shadow] duration-500 sm:p-7 ${
                  i === active ? "border-line bg-surface shadow-lift" : "border-transparent"
                }`}
              >
                <h3
                  className={`text-xl font-bold tracking-[-0.02em] transition-colors duration-500 sm:text-[1.4rem] ${
                    reached ? "text-ink" : "text-ink-2"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-[0.98rem] leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
