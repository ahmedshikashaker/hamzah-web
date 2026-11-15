import { Metadata } from "next";
import Image from "next/image";
import dynamic from "next/dynamic";
import { HashHighlight } from "@/components/effects/HashHighlight";
import { ProductsCatalogClient } from "@/components/products/ProductsCatalogClient";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { productsSuite } from "@/lib/products-data";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";

const HamzahShowreel = dynamic(
  () => import("@/components/HamzahShowreel").then((mod) => mod.HamzahShowreel),
  {
    loading: () => (
      <div className="aspect-video w-full border border-[#2f213f] bg-[#120c19]" />
    ),
  },
);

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

  return (
    <>
      <HashHighlight />
      <PageHero
        eyebrow={messages.productsPage.badge}
        title={messages.productsPage.title}
        subtitle={messages.productsPage.subtitle}
        aside={
          <div className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line bg-canvas px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
              <span>{messages.productsPage.quickJump}</span>
              <span className="text-ink">01—10</span>
            </div>
            <ul className="grid grid-cols-2 gap-px bg-line">
              {productsSuite.map((product) => (
                <li key={product.id} className="bg-surface">
                  <a
                    href={`#${product.id}`}
                    className="group flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium text-ink-2 transition-colors hover:bg-canvas hover:text-ink"
                  >
                    <span className="font-mono text-[11px] font-bold text-muted group-hover:text-accent-text tabular">
                      {product.index}
                    </span>
                    {product.logoSrc ? (
                      <span className="relative h-4 w-4 shrink-0 overflow-hidden bg-white p-0.5">
                        <Image
                          src={product.logoSrc}
                          alt=""
                          fill
                          unoptimized={product.logoSrc.endsWith(".svg")}
                          sizes="16px"
                          className="object-contain"
                        />
                      </span>
                    ) : null}
                    <span className="truncate font-semibold text-ink">
                      {product.title[locale].split("(")[0].trim()}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <Button href="#contact" size="lg" arrow>
          {messages.productsSection.bookDemo}
        </Button>
        <Button href="#products-showreel" size="lg" variant="outline">
          {messages.productsPage.showreelTitle}
        </Button>
      </PageHero>

      {/* Embedded 60 FPS Executive Showreel */}
      <section id="products-showreel" aria-labelledby="products-showreel-heading">
        <div className="shell">
          <div className="relative border-x border-b border-line bg-canvas">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line p-6 sm:p-10 lg:px-14 lg:py-10">
              <div>
                <Eyebrow>{messages.productsPage.showreelEyebrow}</Eyebrow>
                <h2
                  id="products-showreel-heading"
                  className="mt-3 text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl"
                >
                  {messages.productsPage.showreelTitle}
                </h2>
              </div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted" dir="ltr">
                1080P60 · REAL PLATFORM MEDIA
              </span>
            </div>

            <div className="bg-canvas-2 p-4 sm:p-8 lg:p-12">
              <HamzahShowreel lang={locale} variant="products" />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky 01–10 Quick-Jump Bar + Category Filter + All 10 Product Dossiers */}
      <ProductsCatalogClient
        lang={locale}
        labels={{
          partABadge: locale === "ar" ? "الأنظمة المؤسسية" : "ENTERPRISE SYSTEMS",
          partATitle: messages.productsPage.partATitle,
          partASubtitle: messages.productsPage.partASubtitle,
          partBBadge: locale === "ar" ? "المنصات الحية في السوق" : "LIVE MARKET VENTURES",
          partBTitle: messages.productsPage.partBTitle,
          partBSubtitle: messages.productsPage.partBSubtitle,
          keyFeatures: messages.productDetails.whatYouGet,
          quickJump: messages.productsPage.quickJump,
        }}
      />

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
