"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollApi } from "@/components/providers/SmoothScrollProvider";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { film } from "@/lib/site";

interface FilmTheaterProps {
  lang: Locale;
  copy: Messages["film"];
  chapterNames: Record<string, string>;
  origin: { x: number; y: number };
  startAt: number;
  onClose: () => void;
}

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${s % 60 < 10 ? "0" : ""}${s % 60}`;
}

/**
 * The screening room. Opens like an iris from wherever the sun was pressed.
 * The scrubber is the day itself: fourteen chapters, each marked with its hour.
 */
export function FilmTheater({ lang, copy, chapterNames, origin, startAt, onClose }: FilmTheaterProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [closing, setClosing] = useState(false);
  const [idle, setIdle] = useState(false);
  const scroll = useScrollApi();
  const chapters = film.chapters;
  // The theatre only ever renders in the browser, so the window can be asked directly.
  const [source] = useState(() =>
    window.matchMedia("(max-width: 720px)").matches ? film.srcSmall(lang) : film.src(lang),
  );

  const close = useCallback(() => {
    setClosing(true);
    video.current?.pause();
    window.setTimeout(onClose, 380);
  }, [onClose]);

  const toggle = useCallback(() => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }, []);

  const seek = useCallback((seconds: number) => {
    const el = video.current;
    if (!el) return;
    el.currentTime = Math.min(film.duration - 0.1, Math.max(0, seconds));
  }, []);

  // Lock the page, start playback, restore focus on the way out.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    scroll.lock(true);
    closeButton.current?.focus({ preventScroll: true });
    const el = video.current;
    if (el) {
      if (startAt) el.currentTime = startAt;
      el.play().catch((error: unknown) => {
        // Sound was refused (no gesture): fall back to muted playback. Anything
        // else (a file that will not load) leaves the poster and the play button.
        if (!(error instanceof DOMException) || error.name !== "NotAllowedError") return;
        el.muted = true;
        setMuted(true);
        el.play().catch(() => {});
      });
    }
    return () => {
      scroll.lock(false);
      previous?.focus?.({ preventScroll: true });
    };
  }, [scroll, startAt]);

  // Progress is written straight to the DOM every frame; React only hears about chapter changes.
  useEffect(() => {
    let frame = 0;
    let last = -1;
    const loop = () => {
      const el = video.current;
      if (el) {
        const t = el.currentTime;
        track.current?.style.setProperty("--p", (t / film.duration).toFixed(4));
        if (readout.current) readout.current.textContent = `${clock(t)} / ${film.label}`;
        let index = 0;
        for (let i = 0; i < chapters.length; i++) if (t >= chapters[i].at) index = i;
        if (index !== last) {
          last = index;
          setChapter(index);
        }
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [chapters]);

  // Keys: space/k play, arrows seek, m mute, f full screen, esc close, tab stays inside.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = video.current;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === "Tab") {
        const nodes = dialog.current?.querySelectorAll<HTMLElement>("button:not([disabled]), [tabindex='0']");
        if (!nodes || nodes.length === 0) return;
        const first = nodes[0];
        const lastNode = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          lastNode.focus();
        } else if (!event.shiftKey && document.activeElement === lastNode) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      if (!el || event.metaKey || event.ctrlKey) return;
      const onButton = (event.target as HTMLElement)?.tagName === "BUTTON";
      if ((event.key === " " && !onButton) || event.key === "k") {
        event.preventDefault();
        toggle();
      } else if (event.key === "ArrowRight") seek(el.currentTime + 5);
      else if (event.key === "ArrowLeft") seek(el.currentTime - 5);
      else if (event.key === "m") {
        el.muted = !el.muted;
        setMuted(el.muted);
      } else if (event.key === "f") void fullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, toggle, seek]);

  // Controls fade while the film plays and the pointer rests.
  useEffect(() => {
    if (!playing) return;
    let timer = window.setTimeout(() => setIdle(true), 2600);
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 2600);
    };
    window.addEventListener("pointermove", wake);
    window.addEventListener("keydown", wake);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [playing]);

  const hidden = idle && playing;

  async function fullscreen() {
    const el = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!el) return;
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (el.requestFullscreen) await el.requestFullscreen();
    else el.webkitEnterFullscreen?.();
  }

  const scrub = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    seek(Math.min(1, Math.max(0, ratio)) * film.duration);
  };

  const current = chapters[chapter];
  const currentName = chapterNames[current.id];

  return (
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialog}
      data-lenis-prevent
      className={`theater on-dark ${closing ? "is-closing" : ""}`}
      style={{ "--ox": `${origin.x}px`, "--oy": `${origin.y}px` } as React.CSSProperties}
    >
      <div
        className={`flex items-center justify-between gap-6 px-[var(--gutter)] pt-5 transition-opacity duration-500 sm:pt-7 ${
          hidden ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="flex items-baseline gap-3 text-fg">
          <span className="display-xs">{copy.title}</span>
          <span className="hidden text-sm text-soft sm:inline">{copy.kicker}</span>
        </p>
        <button ref={closeButton} type="button" onClick={close} className="theater-btn" aria-label={copy.close}>
          <span className="hidden text-sm font-semibold sm:inline">{copy.close.split(" ")[0]}</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M3 3l12 12M15 3L3 15" />
          </svg>
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-[var(--gutter)] py-4 sm:py-6">
        <div className="relative aspect-[2/1] max-h-full w-full max-w-[calc((100svh-15rem)*2)] bg-black">
          {/* No captions track: the film has no dialogue, and its titles are burned in per language. */}
          <video
            ref={video}
            dir="ltr"
            className="absolute inset-0 h-full w-full cursor-pointer object-cover"
            src={source}
            poster={film.poster}
            playsInline
            preload="auto"
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
          />
          {!playing ? (
            <button
              type="button"
              onClick={toggle}
              aria-label={copy.resume}
              className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 ease-[var(--ease-expo)] hover:scale-110"
            >
              <svg width="22" height="24" viewBox="0 0 22 24" fill="currentColor" aria-hidden="true">
                <path d="M2 1.5v21l18.5-10.5z" />
              </svg>
            </button>
          ) : null}
        </div>
      </div>

      <div
        dir="ltr"
        className={`px-[var(--gutter)] pb-6 transition-opacity duration-500 sm:pb-8 ${hidden ? "opacity-0" : "opacity-100"}`}
      >
        <div className="mb-4 flex items-end justify-between gap-6">
          <p className="flex items-baseline gap-3" aria-live="off">
            <span className="time text-[2rem] leading-none text-fg sm:text-[2.6rem]">{current.time}</span>
            {currentName ? <span className="text-sm font-semibold text-soft">{currentName}</span> : null}
          </p>
          <div className="flex items-center gap-1 sm:gap-2">
            <span ref={readout} className="me-2 hidden text-xs font-semibold tabular-nums text-soft sm:inline">
              0:00 / {film.label}
            </span>
            <button type="button" onClick={toggle} className="theater-btn" aria-label={playing ? copy.pause : copy.resume}>
              {playing ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M3.5 1.5v13L14 8z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="theater-btn"
              aria-label={muted ? copy.unmute : copy.mute}
              aria-pressed={muted}
              onClick={() => {
                const el = video.current;
                if (!el) return;
                el.muted = !el.muted;
                setMuted(el.muted);
              }}
            >
              <svg width="18" height="16" viewBox="0 0 18 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M1 5.5h3L8.5 2v12L4 10.5H1z" fill="currentColor" stroke="none" />
                {muted ? <path d="M11.5 5.5l5 5M16.5 5.5l-5 5" /> : <path d="M11.5 5a4.2 4.2 0 010 6M13.8 2.8a7.4 7.4 0 010 10.4" />}
              </svg>
            </button>
            <button type="button" className="theater-btn" aria-label={copy.fullscreen} onClick={() => void fullscreen()}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M1 5.5V1h4.5M10.5 1H15v4.5M15 10.5V15h-4.5M5.5 15H1v-4.5" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="theater-track"
          role="slider"
          tabIndex={0}
          aria-label={copy.seek}
          aria-valuemin={0}
          aria-valuemax={film.duration}
          aria-valuenow={Math.round(current.at)}
          aria-valuetext={`${current.time}${currentName ? ` — ${currentName}` : ""}`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            scrub(event);
          }}
          onPointerMove={(event) => {
            if (event.buttons === 1) scrub(event);
          }}
        >
          <span className="theater-fill" />
          <span className="theater-knob" />
          {chapters.map((item, index) =>
            index === 0 ? null : (
              <span key={item.id} className="theater-tick" style={{ left: `${(item.at / film.duration) * 100}%` }} />
            ),
          )}
        </div>
        <ol className="mt-3 hidden text-[0.68rem] font-semibold tabular-nums text-soft md:block" aria-label={copy.chapter}>
          <li className="relative h-5">
            {chapters.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => seek(item.at + 0.05)}
                aria-label={`${copy.chapter} ${item.time}${chapterNames[item.id] ? ` — ${chapterNames[item.id]}` : ""}`}
                aria-current={index === chapter ? "true" : undefined}
                className={`absolute top-0 -translate-x-0 transition-colors duration-300 hover:text-gold ${
                  index === chapter ? "text-gold" : ""
                }`}
                style={{ left: `${(item.at / film.duration) * 100}%` }}
              >
                {item.time}
              </button>
            ))}
          </li>
        </ol>
      </div>
    </div>
  );
}
