import { Metadata } from "next";
import { CareersContent } from "@/components/sections/CareersContent";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { getLocalizedCareersBenefits, openPositions } from "@/lib/content";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);

  return pageMetadata({
    lang: locale,
    path: "/careers",
    title: messages.careersPage.title,
    description: messages.careersPage.subtitle,
  });
}

export default async function CareersPage({ params }: PageProps) {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);
  const copy = messages.careersContent;
  const resumeHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`${copy.resumeSubject} — ${siteConfig.name}`)}`;

  return (
    <>
      <PageHero eyebrow={messages.careersPage.badge} title={messages.careersPage.title} subtitle={messages.careersPage.subtitle}>
        <Button href="#openings-title" size="lg" arrow>
          {copy.currentOpenings}
        </Button>
        <Button href={resumeHref} size="lg" variant="outline">
          {copy.sendResume}
        </Button>
      </PageHero>

      <CareersContent
        positions={openPositions}
        benefits={getLocalizedCareersBenefits(locale)}
        copy={copy}
        resumeHref={resumeHref}
      />

      <Contact lang={locale} />
    </>
  );
}
