"use client";

import { useState, useSyncExternalStore } from "react";
import { useZoneTime } from "@/components/day/Clock";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { overlapZones } from "@/lib/services";

const WORK_START = 9;
const WORK_END = 18;

/** Hours one clock is ahead of another, read from two "HH:MM" strings (-12..12). */
function hoursAhead(there: string, here: string) {
  const minutes = (text: string) => Number(text.slice(0, 2)) * 60 + Number(text.slice(3, 5));
  let diff = minutes(there) - minutes(here);
  if (diff > 720) diff -= 1440;
  if (diff < -720) diff += 1440;
  return diff / 60;
}

const noop = () => () => {};
const readZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

interface OverlapProps {
  lang: Locale;
  copy: Messages["overlap"];
}

/**
 * The shared-hours instrument. It reads the visitor's own clock, lays their
 * working day on a 24-hour line, and shows how much of it an engineer in
 * another time zone is also at their desk. Real arithmetic, no stage data.
 */
export function Overlap({ lang, copy }: OverlapProps) {
  const zone = useSyncExternalStore(noop, readZone, () => null);
  const here = useZoneTime(zone ?? "Asia/Kuwait");
  const [engineer, setEngineer] = useState<string>(overlapZones[0].id);
  const there = useZoneTime(engineer);

  const ready = zone !== null && here !== null && there !== null;
  const delta = ready ? hoursAhead(there, here) : -1;
  // Their 09:00–18:00, expressed on the visitor's clock.
  const theirStart = (((WORK_START - delta) % 24) + 24) % 24;
  const shared = Math.max(0, WORK_END - WORK_START - Math.abs(delta));
  const sharedStart = Math.max(WORK_START, WORK_START - delta);
  const nowAt = ready ? Number(here.slice(0, 2)) + Number(here.slice(3, 5)) / 60 : 0;
  const pct = (hours: number) => `${(hours / 24) * 100}%`;
  const city = zone ? zone.split("/").pop()?.replace(/_/g, " ") : "";
  const sharedText = Number.isInteger(shared) ? `${shared}` : shared.toFixed(1);

  // Their bar may wrap past midnight; draw it as up to two pieces.
  const theirEnd = theirStart + (WORK_END - WORK_START);
  const pieces = theirEnd <= 24 ? [[theirStart, theirEnd]] : [[theirStart, 24], [0, theirEnd - 24]];

  return (
    <div className="grid gap-x-8 gap-y-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h3 className="display-s max-w-[14ch]">{copy.title}</h3>
        <p className="mt-5 text-[0.95rem] text-soft" aria-live="polite">
          {ready ? (
            <>
              {copy.yourTime.split("{time}")[0]}
              <span className="time text-[1.15em] text-fg">{here}</span>
              {copy.yourTime.split("{time}")[1]}
            </>
          ) : (
            copy.detecting
          )}
        </p>
        <label className="mt-7 block max-w-[17rem]">
          <span className="field-label">{copy.engineer}</span>
          <select className="field-input" value={engineer} onChange={(event) => setEngineer(event.target.value)}>
            {overlapZones.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="lg:col-span-8">
        <p className="flex items-baseline gap-4">
          <span className="time text-[clamp(4rem,9vw,8.5rem)] leading-[0.85] text-gold">{ready ? sharedText : "–"}</span>
          <span className="display-xs max-w-[11ch]">
            {shared === 0 && ready ? copy.none : shared === 1 ? copy.sharedLabelOne : copy.sharedLabel}
          </span>
        </p>

        <div className="mt-8" dir="ltr" role="img" aria-label={`${copy.hours.replace("{zone}", city ?? "")}: ${sharedText} ${copy.sharedLabel}`}>
          {[
            { label: copy.you, pieces: [[WORK_START, WORK_END]], tone: "bg-gold" },
            { label: copy.engineer.replace(/ (in|في)$/, ""), pieces, tone: "bg-lavender" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-4 border-t border-line py-3">
              <span className="w-20 shrink-0 text-[0.78rem] font-semibold text-soft" dir={lang === "ar" ? "rtl" : "ltr"}>
                {row.label}
              </span>
              <div className="relative h-7 flex-1">
                {row.pieces.map(([from, to], index) => (
                  <span
                    key={index}
                    className={`absolute inset-y-1 rounded-full transition-[left,width] duration-700 ease-[var(--ease-expo)] ${row.tone}`}
                    style={{ left: pct(from), width: pct(to - from), opacity: ready ? 1 : 0.25 }}
                  />
                ))}
                {ready && shared > 0 ? (
                  <span
                    className="absolute inset-y-0 border-x border-fg transition-[left,width] duration-700 ease-[var(--ease-expo)]"
                    style={{ left: pct(sharedStart), width: pct(shared) }}
                  />
                ) : null}
                {ready ? <span className="absolute inset-y-[-0.75rem] w-px bg-fg/60" style={{ left: pct(nowAt) }} /> : null}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-4 border-t border-line pt-2">
            <span className="w-20 shrink-0" />
            <div className="relative h-5 flex-1 text-[0.7rem] font-semibold tabular-nums text-soft">
              {[0, 6, 12, 18, 24].map((hour) => (
                <span key={hour} className="absolute -translate-x-1/2" style={{ left: pct(hour) }}>
                  {hour < 10 ? `0${hour}` : hour}
                </span>
              ))}
              {ready ? (
                <span className="absolute top-0 -translate-x-1/2 translate-y-[1.1rem] text-fg" style={{ left: pct(nowAt) }}>
                  {copy.now}
                </span>
              ) : null}
            </div>
          </div>
        </div>
        <p className="mt-9 max-w-[38rem] text-[0.82rem] text-soft">
          {copy.workday}. {copy.note}
        </p>
      </div>
    </div>
  );
}
