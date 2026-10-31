import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HashHighlight } from "@/components/effects/HashHighlight";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { getLocalizedProducts } from "@/lib/content";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);

  return pageMetadata({
    lang: locale,
    path: "/products",
    title: messages.productsPage.title,
    description: messages.productsPage.subtitle,
  });
}

export default async function ProductsPage({ params }: PageProps) {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);
  const products = getLocalizedProducts(locale);

  return (
    <>
      <HashHighlight />
      <PageHero
        eyebrow={messages.productsPage.badge}
        title={messages.productsPage.title}
        subtitle={messages.productsPage.subtitle}
        aside={
          <ul className="grid grid-cols-2 gap-3">
            {products.map((product, i) => (
              <li key={product.id}>
                <a
                  href={`#${product.id}`}
                  className="group flex h-full flex-col justify-between gap-6 rounded-[22px] border border-line bg-surface/80 p-4 shadow-soft backdrop-blur transition-[transform,border-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift"
                >
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <span>
                    <span className="eyebrow block text-accent-text">{product.category}</span>
                    <span className="mt-2 block font-semibold tracking-[-0.01em] text-ink">{product.title}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        }
      />

      <section aria-label={messages.productsPage.title} className="pb-20 lg:pb-28">
        <div className="shell space-y-20 lg:space-y-32">
          {products.map((product, i) => {
            const reversed = i % 2 === 1;
            return (
              <article
                key={product.id}
                id={product.id}
                className="target-flash grid items-center gap-10 rounded-[36px] lg:grid-cols-12 lg:gap-16"
              >
                <Reveal
                  variant={reversed ? "fade-end" : "fade-start"}
                  distance={40}
                  className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                >
                  <Link
                    href={`/${locale}/products/${product.id}`}
                    aria-label={`${messages.productsSection.viewDetails}: ${product.title}`}
                    className="group relative block overflow-hidden rounded-[32px] bg-night-800 shadow-float ring-1 ring-line"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <Parallax offset={36} scaleFrom={1.14} className="absolute -inset-y-[8%] inset-x-0">
                        <Image
                          src={product.imageSrc}
                          alt={product.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 58vw"
                          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                        />
                      </Parallax>
                      <div className="absolute inset-0 bg-gradient-to-t from-night-950/80 via-night-950/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                        <span className="font-mono text-[clamp(3rem,6vw,5rem)] font-semibold leading-none text-white/90">0{i + 1}</span>
                        <span className="rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-inset ring-white/20 backdrop-blur">
                          {product.category}
                        </span>
                      </div>
                    </div>
                  </Link>
                </Reveal>

                <Reveal delay={0.08} className={`lg:col-span-5 ${reversed ? "lg:order-1" : ""}`}>
                  <Eyebrow>{product.category}</Eyebrow>
                  <h2 className="display-2 mt-5 text-ink">
                    <Link href={`/${locale}/products/${product.id}`} className="rounded-lg transition-colors hover:text-accent-text">
                      {product.title}
                    </Link>
                  </h2>
                  <p className="lead mt-5 text-muted">{product.description}</p>
                  <ul className="mt-8 space-y-3">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 text-[0.98rem] text-ink-2">
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-400/20 text-gold-700 dark:text-gold-300">
                          <CheckIcon size={13} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex flex-wrap items-center gap-3">
                    <Button href={`/${locale}/products/${product.id}`} arrow>
                      {messages.productsSection.viewDetails}
                    </Button>
                    <Button href={`/${locale}/products/${product.id}#book-demo`} variant="ghost">
                      {messages.productsSection.bookDemo}
                    </Button>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <Contact
        lang={locale}
        badgeText={messages.productsPage.contactBadge}
        title={messages.productsPage.contactTitle}
        subtitle={messages.productsPage.contactSubtitle}
        defaultServiceType="Product Demo"
      />
    </>
  );
}
