"use client";

import { useRef } from "react";
import { m, useScroll, useTransform, type MotionValue } from "framer-motion";

interface ScrollTextProps {
  text: string;
  className?: string;
}

/**
 * A paragraph that is read into focus: each word comes up to full ink as the
 * paragraph crosses the window. Unlit words stay above 3:1 contrast.
 */
export function ScrollText({ text, className = "" }: ScrollTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.86", "end 0.42"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word key={index} progress={scrollYProgress} from={index / words.length} to={(index + 1.6) / words.length}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, from, to }: { children: string; progress: MotionValue<number>; from: number; to: number }) {
  // 0.55 is the floor: an unlit word still clears 3:1 on every ground, the gold one included.
  const opacity = useTransform(progress, [from, Math.min(1, to)], [0.55, 1]);
  return (
    <>
      <m.span style={{ opacity }}>{children}</m.span>{" "}
    </>
  );
}
