import { Fragment } from "react";

interface SplitWordsProps {
  text: string;
  className?: string;
  wordClassName?: string;
  /** Index offset so several SplitWords can share one stagger sequence. */
  startIndex?: number;
  /** Milliseconds before the first word. */
  baseDelay?: number;
}

/**
 * Words rise out of a clip, one after another. Pure CSS, so it plays before
 * hydration and never holds back the LCP element.
 */
export function SplitWords({ text, className, wordClassName = "", startIndex = 0, baseDelay = 80 }: SplitWordsProps) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="word-clip">
            <span
              className={`word-rise ${wordClassName}`}
              style={{ "--i": startIndex + i, "--base-delay": `${baseDelay}ms` } as React.CSSProperties}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
