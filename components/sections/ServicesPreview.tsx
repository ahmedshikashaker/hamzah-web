import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLocalizedServices } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface ServicesPreviewProps {
  lang: Locale;
}

/** Homepage services: the four core offerings, with a route to the full catalogue. */
export function ServicesPreview({ lang }: ServicesPreviewProps) {
  const messages = getMessages(lang);
  const services = getLocalizedServices(lang)
    .filter((service) => service.featured)
    .map((service) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      tags: service.tags,
      icon: service.icon,
      href: `/${lang}/services#${service.id}`,
    }));

  const viewAll = (
    <Button href={`/${lang}/services`} variant="outline" arrow>
      {messages.servicesSection.viewAll}
    </Button>
  );

  return (
    <section aria-labelledby="services-title" className="relative py-24 lg:py-32">
      <div className="shell">
        <SectionHeading
          index="04"
          eyebrow={messages.servicesSection.badge}
          title={messages.servicesSection.title}
          titleId="services-title"
          aside={<div className="hidden lg:block">{viewAll}</div>}
        />
        <div className="mt-14 lg:mt-16">
          <ServicesShowcase services={services} exploreLabel={messages.common.explore} />
        </div>
        <div className="mt-10 lg:hidden">{viewAll}</div>
      </div>
    </section>
  );
}
