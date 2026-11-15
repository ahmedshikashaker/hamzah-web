import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ProductVisualViewport } from "@/components/products/ProductVisualViewport";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productsSuite } from "@/lib/products-data";
import { locales, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string; id: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((lang) => productsSuite.map((product) => ({ lang, id: product.id })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const locale = resolveLocale(lang);
  const product = productsSuite.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return pageMetadata({
    lang: locale,
    path: `/products/${product.id}`,
    title: `${product.index}. ${product.title[locale]}`,
    description: product.summary[locale],
  });
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { lang, id } = await params;
  const locale = resolveLocale(lang);
  const messages = getMessages(locale);
  const copy = messages.productDetails;
  const product = productsSuite.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const others = productsSuite.filter((item) => item.id !== product.id).slice(0, 6);
  const prefilledMessage = copy.prefilledMessage.replace("{product}", product.title[locale]);

  return (
    <>
      <PageHero
        eyebrow={`${product.index} / ${product.category[locale]}`}
        title={product.title[locale]}
        subtitle={product.summary[locale]}
        back={{ href: `/${locale}/products`, label: copy.backToProducts }}
        aside={
          <div className="divide-y divide-line border border-line bg-surface font-mono text-xs">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-muted uppercase">INDEX</span>
              <span className="font-bold text-ink">{product.index} / 10</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-muted uppercase">CLASSIFICATION</span>
              <span className="font-semibold text-ink">{product.badgeLabel[locale]}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-muted uppercase">{product.highlights.metricLabel[locale]}</span>
              <span className="font-bold text-ink tabular">{product.highlights.metric}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-muted uppercase">ARCHITECTURE</span>
              <span className="font-medium text-ink">{product.highlights.platformTag[locale]}</span>
            </div>
          </div>
        }
      >
        {product.liveUrl ? (
          <Button
            href={product.liveUrl}
            external
            size="lg"
            icon={<ArrowUpRightIcon size={16} className="rtl:-scale-x-100" />}
          >
            {product.primaryCta.label[locale]}
          </Button>
        ) : null}
        <Button href="#book-demo" size="lg" variant={product.liveUrl ? "outline" : "primary"} arrow>
          {copy.bookDemo}
        </Button>
      </PageHero>

      {/* Authentic Product Visual & Capability Matrix */}
      <section aria-label={product.title[locale]}>
        <div className="shell">
          <div className="relative border-x border-b border-line bg-canvas">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            {/* Full-Width Real Product Photography Frame */}
            <Reveal distance={20} className="border-b border-line bg-canvas-2 p-4 sm:p-8 lg:p-14">
              <div className="mx-auto max-w-5xl">
                <ProductVisualViewport product={product} lang={locale} priority />
              </div>
            </Reveal>

            {/* 4-Column Capability Specification */}
            <div className="grid lg:grid-cols-12">
              <div className="border-b border-line p-6 sm:p-10 lg:col-span-4 lg:border-b-0 lg:border-e lg:p-14">
                <SectionHeading
                  index={product.index}
                  eyebrow={product.badgeLabel[locale]}
                  title={copy.whatYouGet}
                />
              </div>

              <Stagger
                as="ol"
                className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-8"
                stagger={0.06}
              >
                {product.features.map((feature, i) => (
                  <StaggerItem
                    as="li"
                    key={feature.en}
                    className="flex min-h-[180px] flex-col justify-between bg-canvas p-6 sm:p-8 lg:p-10"
                  >
                    <div className="flex items-center justify-between border-b border-line pb-4">
                      <span className="font-mono text-xs font-bold text-accent-text tabular">
                        [0{i + 1}]
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-line bg-accent-soft text-accent-text">
                        <CheckIcon size={14} />
                      </span>
                    </div>
                    <p className="mt-6 text-lg font-bold leading-snug tracking-[-0.02em] text-ink sm:text-xl">
                      {feature[locale]}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={copy.walkthroughBadge}
        title={`${copy.walkthroughTitlePrefix} ${product.title[locale]} ${copy.walkthroughTitleSuffix}`}
        body={copy.walkthroughSubtitle}
        action={
          <div className="flex flex-wrap items-center gap-3">
            <Button href="#book-demo" variant="gold" size="lg" arrow>
              {copy.bookProductDemo} {product.title[locale]}
            </Button>
            {product.liveUrl ? (
              <Button
                href={product.liveUrl}
                external
                variant="outline-light"
                size="lg"
                icon={<ArrowUpRightIcon size={16} className="rtl:-scale-x-100" />}
              >
                {product.primaryCta.label[locale]}
              </Button>
            ) : null}
          </div>
        }
      />

      {/* Related Platforms Architectural Directory (With Real Product Thumbnails) */}
      <section aria-labelledby="more-products-title">
        <div className="shell">
          <div className="relative border-x border-b border-line bg-canvas">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            <div className="border-b border-line p-6 sm:p-10 lg:p-14">
              <SectionHeading
                title={copy.exploreMore}
                titleId="more-products-title"
                aside={
                  <Button href={`/${locale}/products`} variant="outline" arrow>
                    {messages.productsPage.title}
                  </Button>
                }
              />
            </div>

            <Stagger className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
              {others.map((item) => (
                <StaggerItem key={item.id} as="article" className="bg-canvas">
                  <Link
                    href={`/${locale}/products/${item.id}`}
                    className="group flex h-full flex-col justify-between bg-canvas transition-colors hover:bg-surface"
                  >
                    <div>
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-[#120c19]">
                        <Image
                          src={item.imageSrc}
                          alt={item.imageAlt[locale]}
                          fill
                          unoptimized={item.imageSrc.endsWith(".svg")}
                          sizes="(max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                        />
                        <span className="absolute start-3 top-3 border border-[#3b2852] bg-[#150d1e]/95 px-2 py-0.5 font-mono text-[11px] font-bold text-gold-400 tabular">
                          {item.index}
                        </span>
                      </div>

                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-muted">
                            {item.category[locale]}
                          </span>
                          {item.liveDomain ? (
                            <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400" dir="ltr">
                              ● {item.liveDomain}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-2 text-lg font-bold tracking-[-0.02em] text-ink">
                          {item.title[locale]}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm text-muted">
                          {item.summary[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-line px-6 py-3.5">
                      <span className="font-mono text-[11px] font-medium text-muted">
                        {item.highlights.platformTag[locale]}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-line text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                        <ArrowUpRightIcon size={14} className="rtl:-scale-x-100" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <Contact
        lang={locale}
        sectionId="book-demo"
        badgeText={copy.contactBadge}
        title={`${copy.contactTitlePrefix} ${product.title[locale]} ${copy.contactTitleSuffix}`}
        subtitle={copy.contactSubtitle}
        defaultServiceType="Product Demo"
        defaultMessage={prefilledMessage}
        productName={product.title[locale]}
      />
    </>
  );
}
