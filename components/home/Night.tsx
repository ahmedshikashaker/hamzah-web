import Link from "next/link";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { MomentVideo } from "@/components/film/MomentVideo";
import { Overlap } from "@/components/home/Overlap";
import { Process } from "@/components/home/Process";
import { Lines } from "@/components/ui/Lines";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

interface NightProps {
  lang: Locale;
  messages: Messages;
}

/**
 * 23:00. The Gulf is asleep and the other half of the company is at work:
 * engineers in other time zones. The talent offer lives here.
 */
export function Night({ lang, messages }: NightProps) {
  const { night, overlap, process } = messages;

  return (
    <Ground
      id="team"
      color={GROUNDS.night}
      tone="dark"
      time={night.time}
      className="pb-[clamp(5rem,13vh,9rem)] pt-[clamp(6rem,17vh,12rem)]"
      aria-labelledby="night-title"
    >
      <div className="shell">
        <p className="label flex items-center gap-3 text-soft" data-reveal="">
          <span aria-hidden="true" className="inline-block h-[0.62em] w-[0.62em] rounded-full shadow-[inset_0_0_0_1.5px_var(--color-lilac)]" />
          <span className="time text-[1.05rem] tracking-normal text-fg">{night.time}</span>
          <span>{night.label}</span>
        </p>
        <Lines
          id="night-title"
          className="display-l mt-6 max-w-[15ch]"
          lines={[night.titleA, <em key="b">{night.titleB}</em>]}
        />

        <div className="window grain mt-[clamp(3rem,8vh,6rem)] aspect-[4/3] sm:aspect-[2.5/1]" data-reveal="wipe">
          <div className="window-media">
            <MomentVideo src="/film/moments/night.mp4" poster="/film/moments/night.jpg" focus="50% 45%" />
          </div>
        </div>

        <div className="mt-[clamp(3rem,8vh,5.5rem)] grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="body-l" data-reveal="">
              {night.body}
            </p>
            <p className="mt-5 text-[0.92rem] text-soft" data-reveal="">
              {night.note}
            </p>
            <Link href={`/${lang}#contact`} className="btn mt-9" data-reveal="">
              {night.cta}
            </Link>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {night.metrics.map((metric, index) => (
              <div
                key={metric.label}
                className="grid grid-cols-[minmax(0,9.5rem)_1fr] items-baseline gap-x-6 border-t border-line py-4 last:border-b sm:grid-cols-[minmax(0,13rem)_1fr]"
                data-reveal=""
                style={{ "--i": index } as React.CSSProperties}
              >
                <dt className="order-2 text-[0.98rem] text-soft">{metric.label}</dt>
                <dd className="time order-1 text-[clamp(2.2rem,4.4vw,4rem)] leading-none">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-[clamp(5rem,14vh,9rem)] border-t border-fg pt-[clamp(2.5rem,6vh,4rem)]" data-reveal="">
          <Overlap lang={lang} copy={overlap} />
        </div>

        <div className="mt-[clamp(5rem,14vh,9rem)]">
          <Process copy={process} />
        </div>
      </div>
    </Ground>
  );
}
