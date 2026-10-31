"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BACK_LEAF, FRONT_LEAF, MARK_VIEWBOX } from "@/components/brand/mark";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export interface Capability {
  id: string;
  title: string;
  description: string;
  tags: string[];
  href: string;
}

interface HeroShowcaseProps {
  capabilities: Capability[];
  labels: { capabilities: string; explore: string; pause: string; play: string; show: string };
}

const SLIDE_MS = 5200;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The hero "brand card": the Hamzah mark assembling itself on the aubergine
 * ground, with a self-advancing tour of the core capabilities underneath.
 */
export function HeroShowcase({ capabilities, labels }: HeroShowcaseProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const inView = useInView(cardRef, { amount: 0.35 });

  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const autoplay = !reduceMotion && !userPaused;
  const running = autoplay && !hovering && !focusWithin && inView;

  const current = capabilities[index];
  const next = () => {
    if (!autoplay) return;
    setIndex((i) => (i + 1) % capabilities.length);
  };

  // Pointer-driven tilt with depth: the mark drifts further than the card.
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 140, damping: 20, mass: 0.6 });
  const rotateY = useSpring(tiltY, { stiffness: 140, damping: 20, mass: 0.6 });
  const markX = useTransform(rotateY, [-7, 7], [-16, 16]);
  const markY = useTransform(rotateX, [-6, 6], [12, -12]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltY.set(px * 10);
    tiltX.set(-py * 8);
  };

  const onPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
    setHovering(false);
  };

  return (
    <div className="card-rise relative [perspective:1400px]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[48px] bg-gradient-to-br from-lavender-400/35 via-transparent to-gold-400/30 opacity-70 blur-3xl dark:opacity-50"
      />
      <m.div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={onPointerLeave}
        onFocus={() => setFocusWithin(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="bg-brand-card noise relative aspect-[4/5] overflow-hidden rounded-[32px] text-white shadow-float ring-1 ring-white/10 sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-[10/11]"
      >
        <div aria-hidden="true" className="grid-lines-light mask-radial absolute inset-0 opacity-80" />
        <div
          aria-hidden="true"
          className="absolute start-1/2 top-[30%] h-[46%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lavender-300/25 blur-[70px] rtl:translate-x-1/2"
        />

        <div className="relative flex items-center justify-between gap-4 px-6 pt-6 sm:px-7 sm:pt-7">
          <span className="eyebrow text-white/65">{labels.capabilities}</span>
          <div className="flex items-center gap-3">
            <span className="eyebrow tabular text-white/55" aria-hidden="true">
              <span className="text-gold-300">{pad(index + 1)}</span> / {pad(capabilities.length)}
            </span>
            {!reduceMotion ? (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? labels.play : labels.pause}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-white/40 hover:text-white"
              >
                {userPaused ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 4.5v15l13-7.5z" />
                  </svg>
                ) : (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="5" y="4" width="5" height="16" rx="1" />
                    <rect x="14" y="4" width="5" height="16" rx="1" />
                  </svg>
                )}
              </button>
            ) : null}
          </div>
        </div>

        <m.div
          aria-hidden="true"
          style={reduceMotion ? undefined : { x: markX, y: markY }}
          className="absolute inset-x-0 top-16 flex justify-center sm:top-[4.5rem]"
        >
          <AssemblingMark />
        </m.div>

        <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
          <div className="rounded-[24px] border border-white/10 bg-night-950/55 p-5 backdrop-blur-md sm:p-6">
            <div id="hero-capability" aria-live={running ? "off" : "polite"} className="min-h-[9.5rem] sm:min-h-[8.5rem]">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={current.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xl font-bold tracking-[-0.02em] sm:text-[1.6rem]">{current.title}</p>
                    <Link
                      href={current.href}
                      aria-label={`${labels.explore}: ${current.title}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-[background-color,color,transform] duration-300 hover:scale-105 hover:bg-gold-400 hover:text-night-900"
                    >
                      <ArrowUpRightIcon size={17} className="rtl:-scale-x-100" />
                    </Link>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/70">{current.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {current.tags.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-white/[0.07] px-2.5 py-1 text-[0.72rem] font-medium text-white/80 ring-1 ring-inset ring-white/10"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </m.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex gap-1.5">
              {capabilities.map((capability, i) => (
                <button
                  key={capability.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`${labels.show}: ${capability.title}`}
                  aria-current={i === index ? "true" : undefined}
                  aria-controls="hero-capability"
                  className="group flex h-6 flex-1 items-center"
                >
                  <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/15 transition-colors group-hover:bg-white/30">
                    {i < index ? <span className="absolute inset-0 bg-white/55" /> : null}
                    {i === index ? (
                      <span
                        key={`${index}-${autoplay}`}
                        onAnimationEnd={next}
                        className="absolute inset-0 origin-left bg-gold-400 rtl:origin-right"
                        style={
                          autoplay
                            ? {
                                animation: `progress-fill ${SLIDE_MS}ms linear forwards`,
                                animationPlayState: running ? "running" : "paused",
                              }
                            : undefined
                        }
                      />
                    ) : null}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </m.div>
    </div>
  );
}

/** The official two-leaf mark, assembling on load with a periodic light sweep. */
function AssemblingMark() {
  return (
    <div className="float-slow w-[58%] max-w-[300px] sm:w-[38%] lg:w-[56%]">
      <svg viewBox={MARK_VIEWBOX} className="h-auto w-full overflow-visible drop-shadow-[0_28px_50px_rgba(10,4,16,0.55)]">
        <defs>
          <clipPath id="hero-mark-clip">
            <path d={FRONT_LEAF.d} transform={FRONT_LEAF.transform} />
            <path d={BACK_LEAF.d} transform={BACK_LEAF.transform} />
          </clipPath>
          <linearGradient id="hero-mark-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFE2B3" stopOpacity="0" />
            <stop offset="0.5" stopColor="#FFE2B3" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FFE2B3" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="leaf-in-back">
          <path d={BACK_LEAF.d} transform={BACK_LEAF.transform} fill="#FEFEFE" fillOpacity="0.92" />
        </g>
        <g className="leaf-in-front" style={{ "--d": "560ms" } as React.CSSProperties}>
          <path d={FRONT_LEAF.d} transform={FRONT_LEAF.transform} fill="#FEFEFE" />
        </g>
        <g clipPath="url(#hero-mark-clip)">
          <rect className="mark-sheen" x="40" y="250" width="240" height="500" fill="url(#hero-mark-sheen)" />
        </g>
      </svg>
    </div>
  );
}
