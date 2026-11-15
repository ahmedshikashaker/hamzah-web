import type { Metadata } from "next";
import { YourDesk } from "@/components/careers/YourDesk";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { MomentVideo } from "@/components/film/MomentVideo";
import { Arrow, ArrowDown, Lines } from "@/components/ui/Lines";
import { openPositions } from "@/lib/careers";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { meta } = getMessages(locale);
  return pageMetadata({ lang: locale, path: "/careers", title: meta.careersTitle, description: meta.careersDescription });
}

/** The night shift, from the other side: the desk is wherever the reader is. */
export default async function CareersPage({ params }: PageProps) {
  const lang = resolveLocale((await params).lang);
  const messages = getMessages(lang);
  const copy = messages.careers;
  const profileHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(copy.subject)}`;

  return (
    <>
      <Ground
        color={GROUNDS.night}
        tone="dark"
        first
        className="pb-[clamp(4.5rem,12vh,8rem)] pt-[calc(var(--header-h)+clamp(3rem,10vh,7.5rem))]"
        aria-labelledby="careers-title"
      >
        <div className="shell">
          <p className="label fade-up text-soft">{copy.label}</p>
          <div className="mt-6 grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
            <Lines
              as="h1"
              id="careers-title"
              when="load"
              className="display-l lg:col-span-8"
              lines={[copy.titleA, <em key="b">{copy.titleB}</em>]}
            />
            <div className="fade-up lg:col-span-4 lg:pb-[0.8vw]" style={{ "--d": "450ms" } as React.CSSProperties}>
              <p className="body-l max-w-[30rem] text-soft">{copy.sub}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a href={profileHref} className="btn">
                  {copy.send}
                </a>
                <a href="#roles" className="link">
                  {copy.openLabel}
                  <ArrowDown />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-[clamp(4rem,11vh,8rem)] border-t border-line pt-8">
            <YourDesk label={copy.deskLabel} />
          </div>
        </div>
      </Ground>

      <Ground color={GROUNDS.aubergine} tone="dark" className="py-[clamp(5rem,14vh,10rem)]" aria-labelledby="careers-why">
        <div className="shell">
          <div className="window grain aspect-[4/3] sm:aspect-[2.5/1]" data-reveal="wipe">
            <div className="window-media">
              <MomentVideo src="/film/moments/night.mp4" poster="/film/moments/night.jpg" focus="50% 45%" />
            </div>
          </div>

          <div className="mt-[clamp(4rem,11vh,8rem)] grid gap-x-8 gap-y-10 lg:grid-cols-12">
            <h2 id="careers-why" className="label text-soft lg:col-span-3" data-reveal="">
              {copy.whyLabel}
            </h2>
            <ol className="border-b border-line lg:col-span-9">
              {copy.benefits.map((benefit, index) => (
                <li
                  key={benefit.title}
                  className="grid gap-x-8 gap-y-3 border-t border-line py-[clamp(1.6rem,4vh,2.6rem)] lg:grid-cols-9"
                  data-reveal=""
                  style={{ "--i": index } as React.CSSProperties}
                >
                  <span className="time text-[1.05rem] text-soft lg:col-span-1 lg:pt-[0.7vw]">{`0${index + 1}`}</span>
                  <h3 className="display-m lg:col-span-4">{benefit.title}</h3>
                  <p className="body-l text-soft lg:col-span-4 lg:pt-[0.5vw]">{benefit.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Ground>

      <Ground
        id="roles"
        color={GROUNDS.dawn}
        tone="light"
        className="scroll-mt-0 py-[clamp(5.5rem,15vh,11rem)]"
        aria-labelledby="roles-title"
      >
        <div className="shell">
          <p className="label flex items-center gap-3 text-soft" data-reveal="">
            <span className="sun" aria-hidden="true" />
            {copy.openLabel}
            <span className="time text-[1.05rem] tracking-normal text-fg">
              {openPositions.length < 10 ? `0${openPositions.length}` : openPositions.length}
            </span>
          </p>

          {openPositions.length === 0 ? (
            <div className="mt-6 grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
              <Lines id="roles-title" className="display-l lg:col-span-7" lines={[copy.noneTitle]} />
              <div className="lg:col-span-4 lg:col-start-9" data-reveal="">
                <p className="body-l text-soft">{copy.noneBody}</p>
                <a href={profileHref} className="btn mt-8">
                  <span className="sun" aria-hidden="true" />
                  {copy.send}
                </a>
              </div>
            </div>
          ) : (
            <>
              <h2 id="roles-title" className="sr-only">
                {copy.openLabel}
              </h2>
              <ul className="mt-8 border-b border-fg">
                {openPositions.map((position) => (
                  <li key={position.id} data-reveal="">
                    <a
                      href={position.applyHref}
                      className="group grid items-baseline gap-x-8 gap-y-2 border-t border-line py-6 first:border-fg lg:grid-cols-12"
                    >
                      <span className="display-m lg:col-span-6">{position.title}</span>
                      <span className="text-[0.95rem] text-soft lg:col-span-3">{position.department}</span>
                      <span className="text-[0.95rem] text-soft lg:col-span-2">
                        {position.location} · {position.type}
                      </span>
                      <span className="link justify-self-start text-[0.95rem] lg:col-span-1 lg:justify-self-end">
                        {copy.apply}
                        <Arrow />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-10 max-w-[34rem] text-[0.98rem] text-soft" data-reveal="">
                {copy.noneBody}{" "}
                <a href={profileHref} className="link text-fg">
                  {copy.send}
                </a>
              </p>
            </>
          )}
        </div>
      </Ground>
    </>
  );
}
