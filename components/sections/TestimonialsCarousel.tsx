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
    <div className="grid lg:grid-cols-12">
      {/* Left 4-Col Executive Endorsements Index */}
      <div className="flex flex-col justify-between border-b border-line p-6 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-e lg:p-14">
        <div>
          <Reveal distance={12}>
            <Eyebrow index="06">{labels.badge}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 id="testimonials-title" className="display-2 mt-4 text-ink">
              {labels.title}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-10 border-t border-line pt-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.previous}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-surface text-ink transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <ArrowRightIcon size={16} className="rotate-180 rtl:rotate-0" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-surface text-ink transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <ArrowRightIcon size={16} className="rtl:rotate-180" />
            </button>
            <span className="ms-3 font-mono text-xs font-semibold text-muted tabular" aria-live="polite">
              <span className="text-ink">{pad(index + 1)}</span> / {pad(count)}
            </span>
          </div>
          <div className="mt-5 h-[2px] w-full max-w-[220px] overflow-hidden bg-line">
            {autoplay ? (
              <span
                key={index}
                onAnimationEnd={() => go(1)}
                className="block h-full origin-left bg-primary rtl:origin-right"
                style={{
                  animation: `progress-fill ${SLIDE_MS}ms linear forwards`,
                  animationPlayState: running ? "running" : "paused",
                }}
              />
            ) : null}
          </div>
        </Reveal>
      </div>

      {/* Right 8-Col Statement Panel */}
      <div
        className="flex flex-col justify-between bg-surface p-6 sm:p-10 lg:col-span-8 lg:p-14"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
        }}
      >
        <div className="flex items-center justify-between border-b border-line pb-4 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>CLIENT RECORD // {pad(index + 1)}</span>
          <span>{current.company}</span>
        </div>

        <div className="relative my-8 min-h-[14rem]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <m.figure
              key={index}
              custom={direction}
              variants={{
                enter: (d: number) => ({ opacity: 0, x: 36 * d * sign }),
                center: { opacity: 1, x: 0 },
                exit: (d: number) => ({ opacity: 0, x: -36 * d * sign }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              drag={count > 1 ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) go(sign);
                else if (info.offset.x > 70) go(-sign);
              }}
              className="cursor-grab touch-pan-y active:cursor-grabbing"
            >
              <blockquote className="text-[clamp(1.25rem,1rem+1.15vw,1.9rem)] font-medium leading-[1.45] tracking-[-0.02em] text-ink">
                “{current.quote}”
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4 border-t border-line pt-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-primary bg-primary font-mono text-xs font-bold text-on-primary">
                  {current.avatar}
                </span>
                <span>
                  <span className="block font-bold text-ink">{current.author}</span>
                  <span className="block font-mono text-xs text-muted">
                    {current.role} · {current.company}
                  </span>
                </span>
              </figcaption>
            </m.figure>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
