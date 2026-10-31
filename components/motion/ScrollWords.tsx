"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface ScrollWordsProps {
  text: string;
  className?: string;
  /** Text appended after the main statement, revealed in the muted tone. */
  trailing?: string;
  trailingClassName?: string;
}

function Word({
  children,
  progress,
  range,
  className,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <m.span style={{ opacity }} className={className}>
      {children}
    </m.span>
  );
}

/** A statement whose words light up as the reader scrolls through it. */
export function ScrollWords({ text, trailing, className, trailingClassName }: ScrollWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.42"] });

  const main = text.split(/\s+/).filter(Boolean);
  const tail = trailing ? trailing.split(/\s+/).filter(Boolean) : [];
  const total = main.length + tail.length;

  if (reduceMotion) {
    return (
      <p ref={ref} className={className}>
        {text}
        {trailing ? <span className={`block pt-[0.3em] ${trailingClassName ?? ""}`}>{trailing}</span> : null}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {main.map((word, i) => (
        <span key={`m-${i}`}>
          <Word progress={scrollYProgress} range={[i / total, (i + 1) / total]}>
            {word}
          </Word>{" "}
        </span>
      ))}
      {tail.length > 0 ? (
        // The supporting sentence starts on its own line so the two never run together.
        <span className="block pt-[0.3em]">
          {tail.map((word, i) => {
            const index = main.length + i;
            return (
              <span key={`t-${i}`}>
                <Word progress={scrollYProgress} range={[index / total, (index + 1) / total]} className={trailingClassName}>
                  {word}
                </Word>{" "}
              </span>
            );
          })}
        </span>
      ) : null}
    </p>
  );
}
