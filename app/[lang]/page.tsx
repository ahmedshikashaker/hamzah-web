import { Metadata } from "next";
import dynamic from "next/dynamic";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ProductsSpotlight } from "@/components/sections/ProductsSpotlight";
import { ServicesBentoGrid } from "@/components/sections/ServicesBentoGrid";
import { Statement } from "@/components/sections/Statement";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyHamzah } from "@/components/sections/WhyHamzah";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandIdentity } from "@/lib/products-data";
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

  return pageMetadata({
    lang: locale,
    path: "",
    title:
      locale === "ar"
        ? "منصات جاهزة للإطلاق وأفضل المواهب التقنية حول العالم"
        : "Ready-to-Launch Platforms & Elite Global Remote Talent",
    description: brandIdentity.valueProposition[locale],
  });
}

export default async function HomePage({ params }: PageProps) {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);

  return (
    <>
      <Hero lang={locale} />
      <TrustedBy lang={locale} />

      {/* 01 / Executive Briefing Showreel (1080p60 Interactive Keynote) */}
      <section id="executive-showreel" aria-labelledby="executive-showreel-title">
        <div className="shell">
          <div className="relative border-x border-b border-line bg-canvas">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            <div className="border-b border-line p-6 sm:p-10 lg:p-14">
              <SectionHeading
                index="01"
                eyebrow={messages.productsPage.showreelEyebrow}
                title={messages.productsPage.showreelTitle}
                lead={
                  locale === "ar"
                    ? "جولة تنفيذية تفاعلية بدقة 60 إطاراً/ثانية تستعرض محرك المواهب العالمية، القدرات الثماني، والمنصات العشر بصورها الحقيقية."
                    : "60 FPS interactive executive briefing spanning our global talent engine, 8 engineering capabilities, and all 10 live & enterprise platforms."
                }
                titleId="executive-showreel-title"
              />
            </div>

            <div className="bg-canvas-2 p-4 sm:p-8 lg:p-12">
              <HamzahShowreel lang={locale} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 02 / 10-Product Ecosystem Matrix */}
      <ProductsSpotlight
        lang={locale}
        copy={{
          badge: messages.productsSection.badge,
          title: messages.productsSection.title,
          subtitle: messages.productsSection.subtitle,
          viewAll: messages.productsSection.viewAll,
          keyFeatures: messages.productDetails.whatYouGet,
        }}
      />

      {/* 03 / 8 Core Engineering Capabilities */}
      <ServicesBentoGrid
        lang={locale}
        copy={messages.servicesSection}
        exploreLabel={messages.common.explore}
      />

      {/* Statement Interlude */}
      <Statement lang={locale} />

      {/* 04 / Selectivity & Engineering Rigor */}
      <WhyHamzah lang={locale} />

      {/* 05 / 4-Step Deployment Protocol */}
      <HowItWorks lang={locale} />

      {/* 06 / Executive Endorsements */}
      <Testimonials lang={locale} />

      {/* 07 / Institutional Engagement */}
      <Contact lang={locale} index="07" />
    </>
  );
}
