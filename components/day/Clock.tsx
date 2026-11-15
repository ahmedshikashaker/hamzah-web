"use client";

import { useSyncExternalStore } from "react";

/** One shared ticker for every clock on the page; fires when the minute changes. */
const listeners = new Set<() => void>();
let timer: number | undefined;
let stamp = 0;

function tick() {
  const minute = Math.floor(Date.now() / 60000);
  if (minute !== stamp) {
    stamp = minute;
    listeners.forEach((listener) => listener());
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (timer === undefined) {
    stamp = Math.floor(Date.now() / 60000);
    timer = window.setInterval(tick, 4000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}

const formatters = new Map<string, Intl.DateTimeFormat>();

function read(zone: string) {
  let format = formatters.get(zone);
  if (!format) {
    format = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit", hour12: false });
    formatters.set(zone, format);
  }
  return format.format(new Date());
}

/** Current HH:MM in a time zone; `null` until the client has hydrated. */
export function useZoneTime(zone: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => read(zone),
    () => null,
  );
}

interface ClockProps {
  zone: string;
  className?: string;
  /** Show a sun by day and a ring by night next to the time. */
  glyph?: boolean;
}

/** A live clock. Renders a placeholder on the server so hydration never mismatches. */
export function Clock({ zone, className = "", glyph = false }: ClockProps) {
  const time = useZoneTime(zone);
  const hour = time ? Number(time.slice(0, 2)) : 12;
  const night = hour >= 19 || hour < 6;
  return (
    <span className={`inline-flex items-center gap-[0.5em] ${className}`}>
      {glyph ? (
        <span
          aria-hidden="true"
          className="inline-block h-[0.6em] w-[0.6em] rounded-full transition-colors duration-700"
          style={
            night
              ? { boxShadow: "inset 0 0 0 1.5px currentColor" }
              : { background: "var(--color-gold)" }
          }
        />
      ) : null}
      <time className="tabular-nums [direction:ltr]" suppressHydrationWarning>
        {time ?? "--:--"}
      </time>
    </span>
  );
}
