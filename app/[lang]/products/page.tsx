import type { Metadata } from "next";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { FilmFeature } from "@/components/film/FilmFeature";
import { Contact } from "@/components/home/Contact";
import { Timetable, type TimetableRow } from "@/components/products/Timetable";
import { Lines } from "@/components/ui/Lines";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { momentPoster, momentVideo, productGroups, products, shortName } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { meta } = getMessages(locale);
  return pageMetadata({ lang: locale, path: "/products", title: meta.productsTitle, description: meta.productsDescription });
}

/** The timetable: every product at its hour, the film that strings them together, and a way to see one working. */
export default async function ProductsPage({ params }: PageProps) {
  const lang = resolveLocale((await params).lang);
  const messages = getMessages(lang);
  const copy = messages.productsPage;

  const rows: TimetableRow[] = products.map((product) => ({
    id: product.id,
    time: product.time,
    group: product.group,
    name: shortName(product, lang),
    category: product.category[lang],
    moment: product.moment[lang],
    line: product.line[lang],
    where: (product.where ?? product.platform)[lang],
    liveDomain: product.liveDomain,
    poster: momentPoster(product.id),
    video: momentVideo(product.id),
    focus: product.focus,
  }));
  const groups = productGroups.map((group) => ({ id: group.id, label: group.label[lang] }));

  return (
    <>
      <Ground
        color={GROUNDS.paper}
        tone="light"
        first
        className="pb-[clamp(5rem,13vh,9rem)] pt-[calc(var(--header-h)+clamp(3rem,10vh,7.5rem))]"
        aria-labelledby="products-title"
      >
        <div className="shell">
          <p className="label fade-up flex items-center gap-3 text-soft">
            <span className="sun" aria-hidden="true" />
            {copy.label}
          </p>
          <div className="mt-6 grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
            <Lines
              as="h1"
              id="products-title"
              when="load"
              className="display-xl lg:col-span-8"
              lines={[copy.titleA, <em key="b">{copy.titleB}</em>]}
            />
            <p className="body-l fade-up max-w-[30rem] text-soft lg:col-span-4 lg:pb-[1.2vw]" style={{ "--d": "450ms" } as React.CSSProperties}>
              {copy.sub}
            </p>
          </div>

          <div className="mt-[clamp(3.5rem,10vh,7rem)]">
            <Timetable lang={lang} rows={rows} groups={groups} copy={copy} liveLabel={messages.day.liveNow} />
          </div>
        </div>
      </Ground>

      <FilmFeature copy={copy} filmCopy={messages.film} />

      <Contact
        lang={lang}
        copy={messages.contact}
        title={[copy.contactTitleA, copy.contactTitleB]}
        subtitle={copy.contactSub}
      />
    </>
  );
}
