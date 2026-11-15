import Image from "next/image";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { PlaySun } from "@/components/film/PlaySun";
import { Lines } from "@/components/ui/Lines";
import type { Messages } from "@/lib/i18n/messages";
import { film } from "@/lib/site";

interface FilmFeatureProps {
  copy: Messages["productsPage"];
  filmCopy: Messages["film"];
}

/** 23:00. The film, offered as a film: one frame, the sun to start it, how long it runs. */
export function FilmFeature({ copy, filmCopy }: FilmFeatureProps) {
  return (
    <Ground
      id="film"
      color={GROUNDS.night}
      tone="dark"
      time="23:00"
      className="py-[clamp(5.5rem,15vh,11rem)]"
      aria-labelledby="film-title"
    >
      <div className="shell">
        <div className="grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-3 text-soft" data-reveal="">
              <span className="sun" aria-hidden="true" />
              {copy.filmLabel}
              <span className="time text-[1.05rem] tracking-normal text-fg">{filmCopy.duration}</span>
            </p>
            <Lines id="film-title" className="display-l mt-6" lines={[copy.filmTitleA, <em key="b">{copy.filmTitleB}</em>]} />
          </div>
          <p className="body-l max-w-[30rem] text-soft lg:col-span-4 lg:col-start-9" data-reveal="">
            {copy.filmSub}
          </p>
        </div>

        <div className="window grain mt-[clamp(3rem,8vh,5.5rem)] aspect-[4/3] sm:aspect-[2/1]" data-reveal="wipe">
          <div className="window-media">
            <Image src={film.poster} alt="" fill sizes="(min-width: 1640px) 1640px, 92vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 z-[2] grid place-items-center bg-night/25">
            <PlaySun label={filmCopy.play} duration={filmCopy.duration} size="clamp(7rem, 13vw, 11rem)" />
          </div>
          <p className="on-dark absolute inset-x-[4%] bottom-[6%] z-[2] flex items-baseline justify-between gap-6 text-fg">
            <span className="display-s">
              <em>{filmCopy.title}</em>
            </span>
            <span className="label">{filmCopy.kicker}</span>
          </p>
        </div>
      </div>
    </Ground>
  );
}
