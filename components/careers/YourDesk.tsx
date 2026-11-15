"use client";

import { useSyncExternalStore } from "react";
import { useZoneTime } from "@/components/day/Clock";

const noop = () => () => {};
const readZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

/**
 * The visitor's own clock, set as large as the product hours. "Somewhere it
 * is morning" is a claim about where they are sitting, so the page shows it.
 */
export function YourDesk({ label }: { label: string }) {
  const zone = useSyncExternalStore(noop, readZone, () => null);
  const time = useZoneTime(zone ?? "Asia/Kuwait");
  const ready = zone !== null && time !== null;
  const hour = ready ? Number(time.slice(0, 2)) : 12;
  const night = hour >= 19 || hour < 6;
  const city = zone ? zone.split("/").pop()?.replace(/_/g, " ") : "";

  return (
    <div>
      <p className="label flex items-center gap-3 text-soft">
        <span
          aria-hidden="true"
          className="inline-block h-[0.62em] w-[0.62em] rounded-full transition-colors duration-700"
          style={night ? { boxShadow: "inset 0 0 0 1.5px var(--color-lilac)" } : { background: "var(--color-gold)" }}
        />
        <span>{label}</span>
        {ready ? (
          <span className="latin-sans text-fg" dir="ltr">
            {city}
          </span>
        ) : null}
      </p>
      <p className="time desk-time mt-6" aria-live="off">
        <time suppressHydrationWarning>{ready ? time : "--:--"}</time>
      </p>
    </div>
  );
}
