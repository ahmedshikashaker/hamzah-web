import { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Statement } from "@/components/sections/Statement";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyHamzah } from "@/components/sections/WhyHamzah";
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
    path: "",
    title: messages.hero.headlineAccent,
    description: messages.hero.subheadline,
  });
}

export default async function HomePage({ params }: PageProps) {
  const locale = resolveLocale((await params).lang);

  return (
    <>
      <Hero lang={locale} />
      <TrustedBy lang={locale} />
      <Statement lang={locale} />
      <HowItWorks lang={locale} />
      <WhyHamzah lang={locale} />
      <ServicesPreview lang={locale} />
      <Testimonials lang={locale} />
      <Contact lang={locale} index="06" />
    </>
  );
}
