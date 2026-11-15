"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const DAY = 1440;

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

/**
 * Runs the day.
 *
 * - Ground: finds the `[data-ground]` section under the middle of the viewport
 *   and moves the page ground and ink to it. The colours are registered custom
 *   properties, so the whole page cross-fades, header included.
 * - Clock: sections carry `data-time`. Scroll position is read as a time
 *   between two of them, so scrolling is literally time passing. The sun rides
 *   the horizon line at the bottom of the window and turns into a moon at dusk.
 * - Reveals: marks `[data-reveal]` elements as the page reaches them. This is
 *   plain geometry rather than an IntersectionObserver: a target hidden by its
 *   own clip-path, or parked below its mask, has no visible box, so an
 *   observer never reports it and the element would stay hidden for good.
 */
export function DayController() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const sun = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    let sections: HTMLElement[] = [];
    let anchors: { top: number; minutes: number }[] = [];
    let frame = 0;
    let shown = "";
    let ground = "";
    let tone = "";
    let pending: { el: HTMLElement; top: number }[] = [];

    const measure = () => {
      sections = Array.from(document.querySelectorAll<HTMLElement>("[data-ground]"));
      anchors = [];
      let last = -1;
      document.querySelectorAll<HTMLElement>("[data-time]").forEach((el) => {
        const [h, m] = (el.dataset.time ?? "0:0").split(":").map(Number);
        let minutes = h * 60 + m;
        while (minutes <= last) minutes += DAY; // the day wraps into tomorrow
        last = minutes;
        anchors.push({ top: el.getBoundingClientRect().top + window.scrollY, minutes });
      });
      // A masked line is measured by its mask, which does not move.
      pending = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)")).map((el) => ({
        el,
        top: ((el.dataset.reveal === "line" && el.parentElement) || el).getBoundingClientRect().top + window.scrollY,
      }));
    };

    const reveal = () => {
      if (!pending.length) return;
      const line = window.scrollY + window.innerHeight * 0.92;
      pending = pending.filter((item) => {
        if (item.top > line) return true;
        item.el.classList.add("is-in");
        return false;
      });
    };

    const apply = () => {
      reveal();
      const probe = window.innerHeight * 0.55;

      let current: HTMLElement | undefined = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= probe) current = section;
        else break;
      }
      // A short last section never reaches the probe on a tall window: the end of the page is its hour.
      if (sections.length && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections[sections.length - 1];
      }
      if (current) {
        const g = current.dataset.ground ?? "";
        const t = current.dataset.tone ?? "light";
        if (g !== ground) {
          ground = g;
          root.style.setProperty("--ground", g);
        }
        if (t !== tone) {
          tone = t;
          root.dataset.tone = t;
        }
      }

      const el = bar.current;
      if (!el) return;
      if (anchors.length < 3) {
        el.dataset.on = "false";
        return;
      }
      const y = window.scrollY + probe;
      let minutes = anchors[0].minutes;
      for (let i = 0; i < anchors.length; i++) {
        const a = anchors[i];
        const b = anchors[i + 1];
        if (!b || y < b.top) {
          minutes = b ? a.minutes + ((b.minutes - a.minutes) * Math.max(0, y - a.top)) / (b.top - a.top) : a.minutes;
          break;
        }
      }
      const start = anchors[0].minutes;
      const x = Math.min(1, Math.max(0, (minutes - start) / DAY));
      const clock = Math.floor(minutes) % DAY;
      const text = `${pad(Math.floor(clock / 60))}:${pad(clock % 60)}`;
      if (text !== shown) {
        shown = text;
        if (label.current) label.current.textContent = text;
      }
      sun.current?.style.setProperty("--x", x.toFixed(4));
      el.dataset.phase = clock >= 19 * 60 + 30 || clock < 5 * 60 + 30 ? "night" : "day";
      el.dataset.on = window.scrollY > window.innerHeight * 0.5 ? "true" : "false";
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        apply();
      });
    };

    // First pass happens before paint and without the cross-fade.
    root.setAttribute("data-ground-instant", "");
    measure();
    apply();
    root.setAttribute("data-live", "");
    const release = requestAnimationFrame(() =>
      requestAnimationFrame(() => root.removeAttribute("data-ground-instant")),
    );

    const refresh = () => {
      measure();
      apply();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // Components that re-order the page without changing its height ask for a re-read.
    window.addEventListener("day:refresh", refresh);
    const resize = new ResizeObserver(refresh);
    resize.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(release);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("day:refresh", refresh);
      resize.disconnect();
    };
  }, [pathname]);

  return (
    <div ref={bar} className="horizon" data-on="false" data-phase="day" aria-hidden="true">
      <div ref={sun} className="horizon-sun">
        <span ref={label} className="horizon-time">
          05:47
        </span>
        <span className="horizon-disc" />
      </div>
    </div>
  );
}
