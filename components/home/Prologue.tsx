import { Ground, GROUNDS } from "@/components/day/Ground";
import { ScrollText } from "@/components/home/ScrollText";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { products, shortName } from "@/lib/products";

interface PrologueProps {
  lang: Locale;
  copy: Messages["prologue"];
}

/** 06:00. What the company is, in one paragraph, then the day laid out as a timetable. */
export function Prologue({ lang, copy }: PrologueProps) {
  return (
    <Ground id="day" color={GROUNDS.dawn} tone="light" time={copy.time} className="pb-[clamp(5rem,12vh,9rem)] pt-[clamp(6rem,17vh,12rem)]">
      <div className="shell grid gap-x-8 gap-y-8 lg:grid-cols-12">
        <p className="label flex items-baseline gap-3 lg:col-span-2" data-reveal="">
          <span className="time text-[1.05rem] tracking-normal">{copy.time}</span>
          <span className="text-soft">{copy.label}</span>
        </p>
        <ScrollText text={copy.text} className="display-m lg:col-span-9 lg:col-start-3" />
      </div>

      <div className="shell mt-[clamp(5rem,14vh,10rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-fg pb-4">
          <h2 className="display-s" data-reveal="">
            {copy.indexTitle}
          </h2>
          <p className="text-sm text-soft" data-reveal="">
            {copy.indexNote}
          </p>
        </div>
        <ol className="grid gap-x-[clamp(2rem,6vw,7rem)] md:grid-cols-2">
          {products.map((product, index) => (
            <li key={product.id} data-reveal="" style={{ "--i": index % 5 } as React.CSSProperties}>
              <a href={`#${product.id}`} className="index-row group">
                <span className="time index-time">{product.time}</span>
                <span className="display-xs min-w-0 flex-1 truncate">{product.moment[lang]}</span>
                <span className="text-[0.82rem] font-semibold text-soft transition-colors duration-300 group-hover:text-fg">
                  {shortName(product, lang)}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </Ground>
  );
}
