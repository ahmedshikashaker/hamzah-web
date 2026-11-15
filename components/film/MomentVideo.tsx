"use client";

import { useEffect, useRef } from "react";

interface MomentVideoProps {
  src: string;
  poster: string;
  className?: string;
  /** object-position, for when the 16:9 clip is cropped tall or wide. */
  focus?: string;
  /** Load and play immediately (above the fold). */
  eager?: boolean;
  /** Smaller source for narrow screens. */
  mobileSrc?: string;
  label?: string;
  /** Hold the clip on its current frame (used when another clip is in front). */
  paused?: boolean;
}

/**
 * A silent, looping piece of the film. Nothing is fetched until the clip is
 * near the viewport; it pauses again when it leaves, and reduced-motion users
 * keep the poster frame.
 */
export function MomentVideo({ src, poster, className = "", focus = "50% 50%", eager = false, mobileSrc, label, paused = false }: MomentVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const hold = useRef(paused);

  useEffect(() => {
    hold.current = paused;
    const el = ref.current;
    if (!el || !el.getAttribute("src")) return;
    if (paused) el.pause();
    else el.play().catch(() => {});
  }, [paused]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const source = mobileSrc && window.matchMedia("(max-width: 720px)").matches ? mobileSrc : src;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.getAttribute("src")) el.src = source;
          if (!hold.current) el.play().catch(() => {});
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: eager ? "0px" : "35% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src, mobileSrc, eager]);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition: focus }}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}
