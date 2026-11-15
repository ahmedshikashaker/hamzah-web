"use client";

import { useEffect, useRef, useState } from "react";
import { MomentVideo } from "@/components/film/MomentVideo";
import { ProductLinks, ProductLockup } from "@/components/home/Scenes";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { momentPoster, momentVideo, type Product } from "@/lib/products";

interface WorkdayProps {
  items: Product[];
  lang: Locale;
  copy: Messages["day"];
}

/**
 * 08:00 – 13:00. Four products share the office hours, so they share a scene:
 * the entries scroll past on one side while a single window on the other
 * cuts to whichever hour is being read. On small screens each entry carries
 * its own window instead.
 */
export function Workday({ items, lang, copy }: WorkdayProps) {
  const [active, setActive] = useState(0);
  const entries = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (list) => {
        for (const entry of list) {
          if (!entry.isIntersecting) continue;
          const index = entries.current.indexOf(entry.target as HTMLElement);
          if (index >= 0) setActive(index);
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    entries.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="shell">
      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-fg pb-4">
        <h2 className="display-s flex items-baseline gap-4">
          <span className="time">{copy.workdayLabel}</span>
          <span>{copy.workdayTitle}</span>
        </h2>
        <p className="text-sm text-soft">{copy.workdayNote}</p>
      </header>

      <div className="grid gap-x-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {items.map((product, index) => (
            <article
              key={product.id}
              id={product.id}
              ref={(el) => {
                entries.current[index] = el;
              }}
              data-time={product.time}
              data-active={active === index ? "true" : "false"}
              aria-labelledby={`scene-${product.id}`}
              className="workday-entry scroll-mt-24 border-b border-line py-[clamp(3rem,9vh,6rem)] lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center"
            >
              <div className="window grain mb-8 aspect-[4/3] lg:hidden" data-reveal="wipe">
                <div className="window-media">
                  <MomentVideo src={momentVideo(product.id)} poster={momentPoster(product.id)} focus={product.focus} />
                </div>
              </div>
              <p className="time scene-time scene-time-split" aria-hidden="true">
                {product.time}
              </p>
              <p className="label mt-5 flex items-center gap-2.5 text-soft">
                <span className="sun" aria-hidden="true" />
                {product.moment[lang]}
              </p>
              <h3 id={`scene-${product.id}`} className="display-m mt-4 max-w-[16ch]">
                <span className="sr-only">{product.time} — </span>
                {product.line[lang]}
              </h3>
              <p className="mt-6 max-w-[34rem] text-[1.02rem] text-soft">{product.summary[lang]}</p>
              <div className="mt-8">
                <ProductLockup product={product} lang={lang} />
                <ProductLinks product={product} lang={lang} copy={copy} className="mt-6" />
              </div>
            </article>
          ))}
        </div>

        <div className="hidden lg:col-span-5 lg:col-start-8 lg:block" aria-hidden="true">
          <div className="sticky top-[calc(50vh-min(36vh,22rem))] py-10">
            <div className="window grain relative aspect-[4/5] max-h-[72vh] w-full">
              {items.map((product, index) => (
                <div
                  key={product.id}
                  className="workday-clip absolute inset-0"
                  data-state={index === active ? "on" : index < active ? "past" : "next"}
                >
                  <MomentVideo
                    src={momentVideo(product.id)}
                    poster={momentPoster(product.id)}
                    focus={product.focus}
                    paused={index !== active}
                  />
                </div>
              ))}
              <p className="on-dark absolute inset-x-5 bottom-4 flex items-baseline justify-between text-fg">
                <span className="time text-[1.6rem] leading-none">{items[active].time}</span>
                <span className="label">{items[active].moment[lang]}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
