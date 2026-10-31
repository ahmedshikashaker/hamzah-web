"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useDirectionSign } from "@/components/providers/LocaleProvider";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
}

interface TestimonialsCarouselProps {
  items: Testimonial[];
  labels: { badge: string; title: string; previous: string; next: string };
}

const SLIDE_MS = 8000;
const pad = (n: number) => String(n).padStart(2, "0");

export function TestimonialsCarousel({ items, labels }: TestimonialsCarouselProps) {
  const sign = useDirectionSign();
  const reduceMotion = usePrefersReducedMotion();
  const [[index, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const count = items.length;
  const current = items[index];
  const autoplay = !reduceMotion && count > 1;
  const running = autoplay && !hovering && !focused;

  const go = (delta: number) => setSlide(([i]) => [(i + delta + count) % count, delta]);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="flex flex-col lg:col-span-4">
        <Reveal distance={12}>
          <Eyebrow index="05">{labels.badge}</Eyebrow>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 id="testimonials-title" className="display-2 mt-5 text-ink">
            {labels.title}
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="mt-10 lg:mt-auto">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.previous}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-ink transition-[background-color,border-color,color] duration-300 hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <ArrowRightIcon size={18} className="rotate-180 rtl:rotate-0" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-ink transition-[background-color,border-color,color] duration-300 hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <ArrowRightIcon size={18} className="rtl:rotate-180" />
            </button>
            <span className="ms-3 font-mono text-sm text-muted" aria-live="polite">
              <span className="text-ink">{pad(index + 1)}</span> / {pad(count)}
            </span>
          </div>
          <div className="mt-6 h-px w-full max-w-[220px] overflow-hidden bg-line-strong">
            {autoplay ? (
              <span
                key={index}
                onAnimationEnd={() => go(1)}
                className="block h-full origin-left bg-gold-400 rtl:origin-right"
                style={{ animation: `progress-fill ${SLIDE_MS}ms linear forwards`, animationPlayState: running ? "running" : "paused" }}
              />
            ) : null}
          </div>
        </Reveal>
      </div>

      <Reveal className="lg:col-span-8" delay={0.1}>
        <div
          className="relative overflow-hidden rounded-[32px] border border-line bg-surface p-7 shadow-lift sm:p-12 lg:p-14"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
          }}
        >
          <div aria-hidden="true" className="absolute -end-24 -top-24 h-72 w-72 rounded-full bg-lavender-400/15 blur-[90px]" />
          <svg
            aria-hidden="true"
            viewBox="0 0 48 36"
            className="relative h-10 w-14 text-gold-400 sm:h-12 sm:w-16 rtl:-scale-x-100"
            fill="currentColor"
          >
            <path d="M0 36V22.4C0 9.9 6.4 2.2 19.2 0l2 4.6C14.6 6.4 11.4 10.3 11 16h8.8v20H0zm26.4 0V22.4C26.4 9.9 32.8 2.2 45.6 0l2 4.6C41 6.4 37.8 10.3 37.4 16h8.8v20H26.4z" />
          </svg>

          <div className="relative mt-8 min-h-[16rem] sm:min-h-[15rem]">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <m.figure
                key={index}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: 48 * d * sign }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: -48 * d * sign }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -70) go(sign);
                  else if (info.offset.x > 70) go(-sign);
                }}
                className="cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <blockquote className="text-[clamp(1.3rem,1rem+1.25vw,2rem)] font-medium leading-[1.45] tracking-[-0.02em] text-ink">
                  {current.quote}
                </blockquote>
                <figcaption className="mt-10 flex items-center gap-4 border-t border-line pt-7">
                  <span className="bg-brand-card relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ring-2 ring-gold-400/70 ring-offset-2 ring-offset-surface">
                    {current.avatar}
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{current.author}</span>
                    <span className="block text-sm text-muted">
                      {current.role}, {current.company}
                    </span>
                  </span>
                </figcaption>
              </m.figure>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
