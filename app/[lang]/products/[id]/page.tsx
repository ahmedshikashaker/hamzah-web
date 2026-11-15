import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { MomentVideo } from "@/components/film/MomentVideo";
import { Contact } from "@/components/home/Contact";
import { ScrollText } from "@/components/home/ScrollText";
import { Arrow, ArrowOut, Lines } from "@/components/ui/Lines";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { fullName, getProduct, momentPoster, momentVideo, nextProduct, products, shortName } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string; id: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

// Ten products, ten pages. Anything else under /products is a 404.
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const locale = resolveLocale(lang);
  const product = getProduct(id);
  if (!product) return {};
  return pageMetadata({
    lang: locale,
    path: `/products/${product.id}`,
    title: `${fullName(product, locale)} — ${product.category[locale]}`,
    description: product.summary[locale],
  });
}

/** One product, at its hour: the moment it was built for, what it does, and the next thing the day reaches. */
export default async function ProductPage({ params }: PageProps) {
  const { lang: rawLang, id } = await params;
  const lang = resolveLocale(rawLang);
  const product = getProduct(id);
  if (!product) notFound();

  const messages = getMessages(lang);
  const copy = messages.product;
  const name = fullName(product, lang);
  const short = shortName(product, lang);
  const next = nextProduct(product.id);
  const facts = [
    { label: copy.category, value: product.category[lang] },
    { label: copy.platform, value: product.platform[lang] },
    ...(product.where ? [{ label: copy.where, value: product.where[lang] }] : []),
  ];

  return (
    <>
      <Ground
        color={product.ground}
        tone={product.tone}
        time={product.time}
        first
        className="pb-[clamp(4rem,10vh,7rem)] pt-[calc(var(--header-h)+clamp(1.5rem,5vh,3.5rem))]"
        aria-labelledby="product-title"
      >
        <div className="shell">
          <div className="fade-in flex items-center justify-between gap-6 text-[0.92rem]">
            <Link href={`/${lang}/products`} className="link">
              <Arrow className="rotate-180" />
              {copy.back}
            </Link>
            <p className="label flex items-baseline gap-2.5 text-soft">
              {copy.number}
              <span className="time text-[1.05rem] tracking-normal text-fg">{product.index}</span>
              <span aria-hidden="true">/</span>
              <span className="time text-[1.05rem] tracking-normal">10</span>
            </p>
          </div>

          <div className="mt-[clamp(2.5rem,7vh,5rem)] grid items-end gap-x-8 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="time scene-time" aria-hidden="true">
                {product.time}
              </p>
              <p className="label fade-up mt-8 flex items-center gap-2.5 text-soft" style={{ "--d": "150ms" } as React.CSSProperties}>
                <span className="sun" aria-hidden="true" />
                {copy.builtFor} · {product.moment[lang]}
              </p>
              <Lines
                as="h1"
                id="product-title"
                when="load"
                delay={150}
                className={`${name.length > 18 ? "display-m" : "display-l"} mt-4 max-w-[16ch]`}
                lines={[name]}
              />
              <p className="display-s fade-up mt-6 max-w-[24ch]" style={{ "--d": "380ms" } as React.CSSProperties}>
                <em>{product.line[lang]}</em>
              </p>
              <div className="fade-up mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "480ms" } as React.CSSProperties}>
                <a href="#book-demo" className="btn">
                  {copy.demo}
                </a>
                {product.liveUrl ? (
                  <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="link">
                    {copy.visit}
                    <ArrowOut />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="window grain aspect-[4/3] lg:aspect-[4/5]">
                <div className="window-media">
                  <MomentVideo src={momentVideo(product.id)} poster={momentPoster(product.id)} focus={product.focus} eager />
                </div>
              </div>
            </div>
          </div>

          <dl className="mt-[clamp(3rem,8vh,5rem)] grid gap-x-8 border-t border-fg sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="border-b border-line py-4 lg:border-b-0">
                <dt className="label text-soft">{fact.label}</dt>
                <dd className="mt-2 text-[1.02rem] font-semibold">{fact.value}</dd>
              </div>
            ))}
            {product.liveUrl && product.liveDomain ? (
              <div className="border-b border-line py-4 lg:border-b-0">
                <dt className="label text-soft">{copy.live}</dt>
                <dd className="mt-2 text-[1.02rem] font-semibold">
                  <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <span className="latin-sans" dir="ltr">
                      {product.liveDomain}
                    </span>
                    <ArrowOut />
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
        </div>
      </Ground>

      <Ground color={GROUNDS.paper} tone="light" className="py-[clamp(5rem,14vh,10rem)]" aria-labelledby="product-does">
        <div className="shell grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="product-does" className="label text-soft" data-reveal="">
              {copy.does}
            </h2>
            <ScrollText text={product.summary[lang]} className="display-s mt-6 max-w-[26ch]" />
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {product.features.map((feature, index) => (
              <li
                key={feature.en}
                className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-baseline gap-x-4 border-t border-line py-6 last:border-b"
                data-reveal=""
                style={{ "--i": index } as React.CSSProperties}
              >
                <span className="time text-[1.05rem] text-soft">{`0${index + 1}`}</span>
                <span className="display-xs">{feature[lang]}</span>
              </li>
            ))}
          </ol>
        </div>

        {product.gallery.length > 0 && product.liveDomain ? (
          <div className="mt-[clamp(4.5rem,12vh,8rem)]">
            <p className="shell label flex items-center gap-2.5 text-soft" data-reveal="">
              <span className="sun" aria-hidden="true" />
              <span>
                {copy.from.split("{domain}")[0]}
                <span className="latin-sans" dir="ltr">
                  {product.liveDomain}
                </span>
                {copy.from.split("{domain}")[1]}
              </span>
            </p>
            <div className="plates mt-6" data-reveal="" tabIndex={0} role="group" aria-label={`${short} — ${product.liveDomain}`}>
              {product.gallery.map((image, index) => (
                <figure key={image.src} className="plate">
                  <Image
                    src={image.src}
                    alt={`${short} — ${index + 1}`}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 46vw, 86vw"
                  />
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </Ground>

      <Contact
        id="book-demo"
        lang={lang}
        copy={messages.contact}
        title={[copy.demoTitleA.replace("{name}", short), copy.demoTitleB]}
        subtitle={copy.demoSub}
        productName={name}
        defaultMessage={copy.prefill.replace("{name}", name)}
        dawn={false}
      />

      <Ground
        color={next.ground}
        tone={next.tone}
        time={next.time}
        className="py-[clamp(4.5rem,12vh,8.5rem)]"
        aria-labelledby="next-title"
      >
        <div className="shell">
          <Link href={`/${lang}/products/${next.id}`} className="group grid items-end gap-x-8 gap-y-8 lg:grid-cols-12">
            <span className="block lg:col-span-7">
              <span className="label flex items-center gap-2.5 text-soft">
                <span className="sun" aria-hidden="true" />
                {copy.next}
              </span>
              <span className="time scene-time scene-time-split mt-7 block" aria-hidden="true">
                {next.time}
              </span>
              <span id="next-title" className="display-l mt-6 flex items-baseline gap-[0.35em]">
                <span className="sr-only">{next.time} — </span>
                {shortName(next, lang)}
                <Arrow className="text-[0.5em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-[0.35em] rtl:group-hover:-translate-x-[0.35em]" />
              </span>
              <span className="display-xs mt-3 block text-soft">{next.moment[lang]}</span>
            </span>
            <span className="window grain block aspect-[3/2] lg:col-span-5" data-reveal="wipe">
              <span className="window-media block">
                <Image
                  src={momentPoster(next.id)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
                  style={{ objectPosition: next.focus }}
                />
              </span>
            </span>
          </Link>
          <p className="mt-12 border-t border-line pt-6">
            <Link href={`/${lang}/products`} className="link">
              {copy.all}
              <Arrow />
            </Link>
          </p>
        </div>
      </Ground>
    </>
  );
}
