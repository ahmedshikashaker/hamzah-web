import { Metadata } from "next";
import { HashHighlight } from "@/components/effects/HashHighlight";
import { Reveal } from "@/components/motion/Reveal";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { ArrowRightIcon, Icon } from "@/components/ui/icons";
import { getLocalizedServices } from "@/lib/content";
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
    path: "/services",
    title: messages.servicesPage.title,
    description: messages.servicesPage.subtitle,
  });
}

export default async function ServicesPage({ params }: PageProps) {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);
  const page = messages.servicesPage;
  const services = getLocalizedServices(locale);

  return (
    <>
      <HashHighlight />
      <PageHero
        eyebrow={page.badge}
        title={page.title}
        subtitle={page.subtitle}
        aside={
          <nav aria-label={page.jumpTo} className="border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line bg-canvas px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
              <span>{page.jumpTo}</span>
              <span className="text-ink">01—08</span>
            </div>
            <ol className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
              {services.map((service, i) => (
                <li key={service.id} className="bg-surface">
                  <a
                    href={`#${service.id}`}
                    className="group flex items-center gap-2.5 px-4 py-3 text-xs font-medium text-ink-2 transition-colors hover:bg-canvas hover:text-ink"
                  >
                    <span className="font-mono text-[11px] font-bold text-muted group-hover:text-accent-text tabular">
                      0{i + 1}
                    </span>
                    <span className="truncate font-semibold text-ink">{service.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      >
        <Button href="#contact" size="lg" arrow>
          {page.ctaButton}
        </Button>
      </PageHero>

      <section aria-label={page.title}>
        <div className="shell">
          <div className="relative divide-y divide-line border-x border-b border-line bg-canvas">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            {services.map((service, i) => (
              <Reveal
                as="article"
                key={service.id}
                id={service.id}
                distance={18}
                amount={0.25}
                className="target-flash group grid gap-6 bg-canvas p-6 transition-colors duration-200 hover:bg-surface sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-14"
              >
                <div className="flex items-center gap-4 lg:col-span-1 lg:block">
                  <span className="font-mono text-xs font-bold text-accent-text tabular">[0{i + 1}]</span>
                </div>

                <div className="lg:col-span-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[2px] border border-line bg-canvas-2 text-ink transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <h2 className="mt-5 text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
                    {service.title}
                  </h2>
                </div>

                <div className="lg:col-span-4">
                  <p className="lead text-muted">{service.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" dir="ltr">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-[2px] border border-line bg-canvas-2 px-2.5 py-1 font-mono text-[11px] font-medium text-ink-2"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start lg:col-span-3 lg:justify-end">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2.5 rounded-[2px] border border-line bg-surface px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary"
                  >
                    <span>{page.discuss}</span>
                    <ArrowRightIcon size={13} className="rtl:-scale-x-100" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={page.ctaText}
        action={
          <Button href="#contact" variant="gold" size="lg" arrow>
            {page.ctaButton}
          </Button>
        }
      />

      <Contact lang={locale} />
    </>
  );
}
