import Link from "next/link";
import { preload } from "react-dom";
import { MomentVideo } from "@/components/film/MomentVideo";
import { PlaySun } from "@/components/film/PlaySun";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { ArrowDown, Lines } from "@/components/ui/Lines";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

interface HeroProps {
  lang: Locale;
  copy: Messages["hero"];
  film: Messages["film"];
}

/** 05:47. The film's dawn fills the window; the headline rises out of it. */
export function Hero({ lang, copy, film }: HeroProps) {
  preload("/film/dawn-poster.jpg", { as: "image", fetchPriority: "high" });

  return (
    <Ground color={GROUNDS.night} tone="dark" time={copy.time} first className="hero overflow-clip" aria-labelledby="hero-title">
      <div className="hero-media grain absolute inset-0" aria-hidden="true">
        <MomentVideo src="/film/dawn.mp4" mobileSrc="/film/dawn-720.mp4" poster="/film/dawn-poster.jpg" eager focus="50% 40%" />
        <div className="hero-scrim absolute inset-0" />
      </div>

      <div className="shell relative flex min-h-[100svh] flex-col justify-end pb-[clamp(4.25rem,9vh,6.5rem)] pt-[calc(var(--header-h)+2rem)]">
        <div className="flex items-end justify-between gap-6">
          <p className="label fade-up flex items-center gap-3" style={{ "--d": "250ms" } as React.CSSProperties}>
            <span className="sun" aria-hidden="true" />
            <span className="time text-[1.05rem] tracking-normal">{copy.time}</span>
            <span>{copy.place}</span>
          </p>
          <div className="fade-up lg:hidden" style={{ "--d": "900ms" } as React.CSSProperties}>
            <PlaySun label={film.playShort} duration={film.duration} size="5.75rem" />
          </div>
        </div>

        <Lines
          as="h1"
          id="hero-title"
          when="load"
          delay={200}
          className="display-xl mt-5 sm:mt-6"
          lines={[
            copy.line1,
            <>
              {copy.line2Before}
              <em>{copy.line2Em}</em>
              {copy.line2After}
            </>,
          ]}
        />

        <div className="mt-8 grid items-end gap-x-8 gap-y-8 sm:mt-10 lg:grid-cols-12">
          <p className="body-l fade-up max-w-[35rem] text-fg lg:col-span-5" style={{ "--d": "700ms" } as React.CSSProperties}>
            {copy.sub}
          </p>
          <div
            className="fade-up flex flex-wrap items-center gap-x-8 gap-y-4 lg:col-span-4 lg:col-start-7"
            style={{ "--d": "820ms" } as React.CSSProperties}
          >
            <Link href={`/${lang}#contact`} className="btn">
              {copy.cta}
            </Link>
            <a href="#day" className="link">
              {copy.secondary}
              <ArrowDown />
            </a>
          </div>
          <div className="fade-up hidden justify-self-end lg:col-span-2 lg:block" style={{ "--d": "1000ms" } as React.CSSProperties}>
            <PlaySun label={film.play} duration={film.duration} size="9.25rem" />
          </div>
        </div>
      </div>
    </Ground>
  );
}
