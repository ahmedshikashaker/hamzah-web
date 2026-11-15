import type { Metadata } from "next";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { MomentVideo } from "@/components/film/MomentVideo";
import { ClientsLine } from "@/components/home/Capabilities";
import { Contact } from "@/components/home/Contact";
import { Process } from "@/components/home/Process";
import { Arrow, Lines } from "@/components/ui/Lines";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { meta } = getMessages(locale);
  return pageMetadata({ lang: locale, path: "/services", title: meta.servicesTitle, description: meta.servicesDescription });
}

/**
 * Dusk to dawn. The eight services are set as large as the products' hours,
 * one to a row, each with an anchor the rest of the site links to.
 */
export default async function ServicesPage({ params }: PageProps) {
  const lang = resolveLocale((await params).lang);
  const messages = getMessages(lang);
  const copy = messages.servicesPage;

  return (
    <>
      <Ground
        color={GROUNDS.aubergine}
        tone="dark"
        time="19:52"
        first
        className="pb-[clamp(4rem,10vh,7rem)] pt-[calc(var(--header-h)+clamp(3rem,10vh,7.5rem))]"
        aria-labelledby="services-title"
      >
        <div className="shell">
          <p className="label fade-up flex items-center gap-3 text-soft">
            <span className="sun" aria-hidden="true" />
            {copy.label}
          </p>
          <div className="mt-6 grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
            <Lines
              as="h1"
              id="services-title"
              when="load"
              className="display-xl lg:col-span-8"
              lines={[copy.titleA, <em key="b">{copy.titleB}</em>]}
            />
            <p className="body-l fade-up max-w-[30rem] text-soft lg:col-span-4 lg:pb-[1.2vw]" style={{ "--d": "450ms" } as React.CSSProperties}>
              {copy.sub}
            </p>
          </div>

          <div className="window grain mt-[clamp(3rem,9vh,6rem)] aspect-[4/3] sm:aspect-[2.6/1]">
            <div className="window-media">
              <MomentVideo src="/film/moments/dusk.mp4" poster="/film/moments/dusk.jpg" focus="50% 55%" eager />
            </div>
          </div>
        </div>
      </Ground>

      <Ground color={GROUNDS.aubergine} tone="dark" className="pb-[clamp(5rem,13vh,9rem)]" aria-label={copy.label}>
        <ol className="shell border-b border-line">
          {services.map((service) => (
            <li key={service.id} id={service.id} className="service-block">
              <span className="time text-[1.05rem] text-soft lg:col-span-1 lg:pt-[1.1vw]" data-reveal="">
                {service.index}
              </span>
              <h2 className="service-block-name display-l transition-colors duration-700 lg:col-span-6" data-reveal="">
                {service.name[lang]}
              </h2>
              <div className="lg:col-span-4 lg:col-start-9 lg:pt-[0.9vw]" data-reveal="" style={{ "--i": 1 } as React.CSSProperties}>
                <p className="body-l">{service.description[lang]}</p>
                <p className="latin-sans mt-5 text-[0.86rem] font-semibold text-soft" dir="ltr">
                  {service.tags.join("  ·  ")}
                </p>
                <a href="#contact" className="link mt-7 text-[0.95rem]">
                  {copy.discuss}
                  <Arrow />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </Ground>

      <Ground color={GROUNDS.night} tone="dark" time="23:00" className="py-[clamp(5.5rem,15vh,11rem)]">
        <div className="shell">
          <Process copy={messages.process} />
          <ClientsLine line={messages.clients.line} />
        </div>
      </Ground>

      <Contact lang={lang} copy={messages.contact} title={[copy.ctaTitleA, copy.ctaTitleB]} subtitle={copy.ctaSub} />
    </>
  );
}
