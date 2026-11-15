"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Lines";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import type { ProductGroup } from "@/lib/products";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

export interface TimetableRow {
  id: string;
  time: string;
  group: ProductGroup;
  name: string;
  category: string;
  moment: string;
  line: string;
  /** Where it runs, or what it runs on. */
  where: string;
  liveDomain?: string;
  poster: string;
  video: string;
  focus: string;
}

interface TimetableProps {
  lang: Locale;
  rows: TimetableRow[];
  groups: { id: ProductGroup | "all"; label: string }[];
  copy: Messages["productsPage"];
  liveLabel: string;
}

/**
 * The ten products as a departures board, in the order the day reaches them.
 * Filtering keeps the order. With a mouse, the footage for the hour under the
 * pointer travels alongside it; on touch screens each row carries a still.
 */
export function Timetable({ lang, rows, groups, copy, liveLabel }: TimetableProps) {
  const [group, setGroup] = useState<ProductGroup | "all">("all");
  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState(rows[0].id);
  const still = usePrefersReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const at = useRef({ x: 0, y: 0, placed: false });
  const frame = useRef(0);

  const visible = group === "all" ? rows : rows.filter((row) => row.group === group);
  const current = rows.find((row) => row.id === shown) ?? rows[0];

  // The list changed without the page necessarily changing height: have the day re-read its hours.
  useEffect(() => {
    window.dispatchEvent(new Event("day:refresh"));
  }, [group]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const follow = () => {
    frame.current = 0;
    const el = box.current;
    if (!el) return;
    const p = at.current;
    const t = target.current;
    p.x += (t.x - p.x) * 0.16;
    p.y += (t.y - p.y) * 0.16;
    el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
    if (Math.abs(t.x - p.x) > 0.4 || Math.abs(t.y - p.y) > 0.4) frame.current = requestAnimationFrame(follow);
  };

  const onMove = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const el = box.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const rtl = document.documentElement.dir === "rtl";
    // Beside and below the pointer, so the row being read stays readable; above it near the foot of the window.
    const x = rtl ? event.clientX - w - 40 : event.clientX + 40;
    const below = event.clientY + 44;
    const y = below + h > window.innerHeight - 16 ? event.clientY - h - 44 : below;
    target.current = {
      x: Math.min(window.innerWidth - w - 16, Math.max(16, x)),
      y: Math.min(window.innerHeight - h - 16, Math.max(16, y)),
    };
    if (!at.current.placed) {
      at.current = { ...target.current, placed: true };
    }
    if (!frame.current) frame.current = requestAnimationFrame(follow);
  };

  const enter = (id: string) => (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    setActive(id);
    setShown(id);
  };

  return (
    <div>
      <div role="group" aria-label={copy.filter} className="flex flex-wrap gap-x-8 gap-y-2 border-b border-fg pb-5">
        {groups.map((item) => {
          const count = item.id === "all" ? rows.length : rows.filter((row) => row.group === item.id).length;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === group}
              onClick={() => setGroup(item.id)}
              className="tt-filter"
            >
              <span>{item.label}</span>
              <span className="time text-[0.85em] text-soft">{count < 10 ? `0${count}` : count}</span>
            </button>
          );
        })}
      </div>

      <p className="tt-row tt-head label hidden text-soft lg:grid" aria-hidden="true">
        <span>{copy.colTime}</span>
        <span>{copy.colProduct}</span>
        <span>{copy.colMoment}</span>
        <span>{copy.colWhere}</span>
        <span />
      </p>

      <ol key={group} className="tt-list" onPointerMove={onMove} onPointerLeave={() => setActive(null)}>
        {visible.map((row, index) => (
          <li key={row.id} data-time={row.time} className="fade-up" style={{ "--i": index } as React.CSSProperties}>
            <Link
              href={`/${lang}/products/${row.id}`}
              className="tt-row group"
              onPointerEnter={enter(row.id)}
            >
              <span className="time tt-time">{row.time}</span>
              <span className="min-w-0">
                <span className="display-m block">{row.name}</span>
                <span className="mt-1.5 block text-[0.86rem] text-soft">{row.category}</span>
              </span>
              <span className="min-w-0">
                <span className="label flex items-center gap-2.5 text-soft">
                  <span className="sun" aria-hidden="true" />
                  {row.moment}
                </span>
                <span className="display-xs mt-2 hidden max-w-[26ch] lg:block">{row.line}</span>
              </span>
              <span className="hidden min-w-0 text-[0.86rem] leading-snug text-soft lg:block">
                <span className="block">{row.where}</span>
                {row.liveDomain ? (
                  <span className="mt-1.5 flex items-center gap-2 text-fg">
                    <span className="sun text-[0.8em]" aria-hidden="true" />
                    <span>
                      {liveLabel} · <span className="latin-sans" dir="ltr">{row.liveDomain}</span>
                    </span>
                  </span>
                ) : null}
              </span>
              <Arrow className="hidden justify-self-end text-[1.4rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:block" />
              <span className="tt-thumb window lg:hidden" aria-hidden="true">
                <Image src={row.poster} alt="" width={320} height={180} sizes="6rem" className="h-full w-full object-cover" style={{ objectPosition: row.focus }} />
              </span>
            </Link>
          </li>
        ))}
      </ol>

      <div ref={box} className="tt-preview window grain" data-on={active ? "true" : "false"} aria-hidden="true">
        {still ? (
          // eslint-disable-next-line @next/next/no-img-element -- a decorative still that follows the pointer
          <img src={current.poster} alt="" className="h-full w-full object-cover" style={{ objectPosition: current.focus }} />
        ) : (
          <video
            key={current.id}
            src={active ? current.video : undefined}
            poster={current.poster}
            className="h-full w-full object-cover"
            style={{ objectPosition: current.focus }}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            disablePictureInPicture
          />
        )}
        <p className="on-dark absolute inset-x-4 bottom-3 z-[2] flex items-baseline justify-between text-fg">
          <span className="time text-[1.5rem] leading-none">{current.time}</span>
          <span className="label">{current.moment}</span>
        </p>
      </div>
    </div>
  );
}
