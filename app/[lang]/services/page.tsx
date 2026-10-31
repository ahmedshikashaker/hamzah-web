import { Metadata } from "next";
import { HashHighlight } from "@/components/effects/HashHighlight";
import { Reveal } from "@/components/motion/Reveal";
import { Contact } from "@/components/sections/Contact";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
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
          <nav aria-label={page.jumpTo} className="rounded-[28px] border border-line bg-surface/80 p-6 shadow-soft backdrop-blur">
            <p className="eyebrow text-muted">{page.jumpTo}</p>
            <ol className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              {services.map((service, i) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="group flex items-baseline gap-3 rounded-lg py-1.5 text-[0.92rem] font-medium text-ink-2 transition-colors hover:text-ink"
                  >
                    <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent-text">0{i + 1}</span>
                    <span className="relative">
                      {service.title}
                      <span className="absolute -bottom-0.5 start-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 rtl:origin-right" />
                    </span>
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

      <section aria-label={page.title} className="pb-16 lg:pb-24">
        <div className="shell">
          <div className="border-b border-line">
            {services.map((service, i) => (
              <Reveal
                as="article"
                key={service.id}
                id={service.id}
                distance={24}
                amount={0.3}
                className="target-flash group relative grid gap-6 rounded-[28px] border-t border-line px-1 py-10 lg:grid-cols-12 lg:gap-10 lg:px-6 lg:py-14"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[28px] bg-surface opacity-0 shadow-soft transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="relative flex items-center gap-4 lg:col-span-1 lg:block">
                  <span className="font-mono text-sm text-muted">0{i + 1}</span>
                </div>
                <div className="relative lg:col-span-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-plum-700/[0.07] text-accent-text transition-colors duration-500 group-hover:bg-primary group-hover:text-on-primary dark:bg-white/[0.06]">
                    <Icon name={service.icon} size={26} />
                  </span>
                  <h2 className="mt-6 text-[clamp(1.6rem,1.2rem+1.1vw,2.2rem)] font-bold leading-tight tracking-[-0.03em] text-ink">
                    {service.title}
                  </h2>
                </div>
                <div className="relative lg:col-span-4">
                  <p className="lead text-muted">{service.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-ink/[0.05] px-3 py-1.5 text-xs font-medium text-ink-2 ring-1 ring-inset ring-line">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative flex items-start lg:col-span-3 lg:justify-end">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 whitespace-nowrap rounded-full text-sm font-semibold text-accent-text transition-colors hover:text-ink"
                  >
                    {page.discuss}
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                      <ArrowRightIcon size={15} className="rtl:-scale-x-100" />
                    </span>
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
