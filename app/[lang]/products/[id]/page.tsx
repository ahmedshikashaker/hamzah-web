import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLocalizedProducts, products } from "@/lib/content";
import { locales, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string; id: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((lang) => products.map((product) => ({ lang, id: product.id })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const locale = resolveLocale(lang);
  const product = getLocalizedProducts(locale).find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return pageMetadata({
    lang: locale,
    path: `/products/${product.id}`,
    title: product.title,
    description: product.description,
  });
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { lang, id } = await params;
  const locale = resolveLocale(lang);
  const messages = getMessages(locale);
  const copy = messages.productDetails;
  const all = getLocalizedProducts(locale);
  const product = all.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const others = all.filter((item) => item.id !== product.id);
  const prefilledMessage = copy.prefilledMessage.replace("{product}", product.title);

  return (
    <>
      <PageHero
        eyebrow={product.category}
        title={product.title}
        subtitle={product.description}
        back={{ href: `/${locale}/products`, label: copy.backToProducts }}
      >
        <Magnetic>
          <Button href="#book-demo" size="lg" arrow>
            {copy.bookDemo}
          </Button>
        </Magnetic>
        <Button href={`/${locale}/products`} size="lg" variant="outline">
          {copy.exploreMore}
        </Button>
      </PageHero>

      <section aria-label={product.title} className="pb-20 lg:pb-28">
        <div className="shell">
          <Reveal distance={40} variant="scale">
            <div className="relative overflow-hidden rounded-[36px] bg-night-800 shadow-float ring-1 ring-line">
              <div className="relative aspect-[16/10] sm:aspect-[21/10]">
                <Parallax offset={48} scaleFrom={1.12} className="absolute -inset-y-[10%] inset-x-0">
                  <Image
                    src={product.imageSrc}
                    alt={product.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-cover"
                  />
                </Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-night-950/70 via-transparent to-transparent" />
                <span className="absolute bottom-6 start-6 rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur sm:bottom-8 sm:start-8">
                  {product.category}
                </span>
              </div>
            </div>
          </Reveal>

          <div className="mt-20 grid gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow={product.title} title={copy.whatYouGet} />
            </div>
            <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:col-span-8" stagger={0.08}>
              {product.features.map((feature, i) => (
                <StaggerItem
                  as="li"
                  key={feature}
                  className="group relative flex min-h-[180px] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-surface p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm text-muted">0{i + 1}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-400/20 text-gold-700 transition-colors duration-500 group-hover:bg-gold-400 group-hover:text-night-900 dark:text-gold-300">
                      <CheckIcon size={16} />
                    </span>
                  </div>
                  <p className="mt-10 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink">{feature}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={copy.walkthroughBadge}
        title={`${copy.walkthroughTitlePrefix} ${product.title} ${copy.walkthroughTitleSuffix}`}
        body={copy.walkthroughSubtitle}
        action={
          <Button href="#book-demo" variant="gold" size="lg" arrow>
            {copy.bookProductDemo} {product.title}
          </Button>
        }
      />

      <section aria-labelledby="more-products-title" className="py-20 lg:py-28">
        <div className="shell">
          <SectionHeading
            title={copy.exploreMore}
            titleId="more-products-title"
            aside={
              <Button href={`/${locale}/products`} variant="outline" arrow>
                {messages.productsPage.title}
              </Button>
            }
          />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3" stagger={0.08}>
            {others.map((item) => (
              <StaggerItem key={item.id} as="article" className="h-full">
                <Link
                  href={`/${locale}/products/${item.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-lift"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-night-800">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-night-950/50 to-transparent" />
                  </div>
                  <div className="flex flex-1 items-end justify-between gap-4 p-6">
                    <div>
                      <span className="eyebrow text-accent-text">{item.category}</span>
                      <h3 className="mt-2 text-xl font-bold tracking-[-0.02em] text-ink">{item.title}</h3>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-[background-color,border-color,color] duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                      <ArrowUpRightIcon size={16} className="rtl:-scale-x-100" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <Contact
        lang={locale}
        sectionId="book-demo"
        badgeText={copy.contactBadge}
        title={`${copy.contactTitlePrefix} ${product.title} ${copy.contactTitleSuffix}`}
        subtitle={copy.contactSubtitle}
        defaultServiceType="Product Demo"
        defaultMessage={prefilledMessage}
        productName={product.title}
      />
    </>
  );
}
