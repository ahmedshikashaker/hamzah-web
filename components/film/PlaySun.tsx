"use client";

import { useRef } from "react";
import { useFilm } from "./FilmProvider";

interface PlaySunProps {
  label: string;
  duration: string;
  className?: string;
  /** Start the film at a chapter (seconds). */
  startAt?: number;
  size?: string;
}

/**
 * The sun is the play button. It leans towards the pointer, and the theatre
 * opens out of it when pressed.
 */
export function PlaySun({ label, duration, className = "", startAt = 0, size }: PlaySunProps) {
  const film = useFilm();
  const ref = useRef<HTMLButtonElement>(null);

  const lean = (event: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    el.style.translate = `${(dx * 18).toFixed(1)}px ${(dy * 18).toFixed(1)}px`;
  };
  const rest = () => {
    if (ref.current) ref.current.style.translate = "0px 0px";
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        film.open({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }, startAt);
      }}
      onPointerMove={lean}
      onPointerLeave={rest}
      className={`sun-play [transition:translate_0.6s_var(--ease-expo),transform_0.7s_var(--ease-expo)] ${className}`}
      style={size ? ({ "--size": size } as React.CSSProperties) : undefined}
    >
      <span className="flex flex-col items-center gap-1.5">
        <svg width="15" height="17" viewBox="0 0 15 17" fill="currentColor" aria-hidden="true">
          <path d="M1 1v15l13-7.5z" />
        </svg>
        <span className="max-w-[6.5em] text-[0.82rem] font-semibold leading-[1.15]">{label}</span>
        <span className="text-[0.7rem] font-semibold tabular-nums opacity-70 [direction:ltr]">{duration}</span>
      </span>
    </button>
  );
}

/** Text-link variant for places where a disc would be too loud. */
export function PlayLink({ label, className = "" }: { label: string; className?: string }) {
  const film = useFilm();
  return (
    <button
      type="button"
      onClick={(event) => film.open({ x: event.clientX, y: event.clientY })}
      className={`link ${className}`}
    >
      <span className="sun" aria-hidden="true" />
      {label}
    </button>
  );
}
