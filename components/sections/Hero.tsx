import { HeroShowcase, type Capability } from "@/components/sections/HeroShowcase";
import { CountUp } from "@/components/motion/CountUp";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitWords } from "@/components/motion/SplitWords";
import { Button } from "@/components/ui/Button";
import { PlayIcon } from "@/components/ui/icons";
import { getLocalizedProducts, getLocalizedServices, hero } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface HeroProps {
  lang: Locale;
}

export function Hero({ lang }: HeroProps) {
  const messages = getMessages(lang);
  const copy = messages.hero;

  const capabilities: Capability[] = [
    ...getLocalizedServices(lang)
      .filter((service) => service.featured)
      .map((service) => ({
        id: service.id,
        title: service.title,
        description: service.description,
        tags: service.tags,
        href: `/${lang}/services#${service.id}`,
      })),
    {
      id: "digital-products",
      title: copy.digitalProducts,
      description: messages.productsPage.subtitle,
      tags: getLocalizedProducts(lang).map((product) => product.title),
      href: `/${lang}/products`,
    },
  ];

  const stats = [
    { value: hero.stats[0].value, label: copy.stats.techSpecialists },
    { value: hero.stats[1].value, label: copy.stats.countries },
    { value: hero.stats[2].value, label: copy.stats.firstMatch },
    { value: hero.stats[3].value, label: copy.stats.successRate },
  ];

  const headlineWords = copy.headline.split(/\s+/).filter(Boolean).length;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-lines mask-radial absolute inset-0 opacity-80" />
        <div className="absolute -top-48 start-[-12%] h-[640px] w-[640px] rounded-full bg-lavender-400/20 blur-[130px] dark:bg-lavender-400/15" />
        <div className="absolute end-[-14%] top-[28%] h-[560px] w-[560px] rounded-full bg-gold-400/15 blur-[130px] dark:bg-gold-400/10" />
      </div>

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p
              className="fade-rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pe-4 ps-2 text-[0.85rem] font-medium text-ink-2 shadow-soft backdrop-blur"
              style={{ "--d": "0ms" } as React.CSSProperties}
            >
              <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full bg-gold-400/20">
                <span className="h-2 w-2 rounded-full bg-gold-500 animate-pulse-dot dark:bg-gold-400" />
              </span>
              {copy.badge}
            </p>

            <h1 id="hero-title" className="display-1 mt-8 text-ink">
              <SplitWords text={copy.headline} className="block" baseDelay={120} />
              <span
                className="accent-reveal mt-1 block"
                style={{ "--d": `${180 + headlineWords * 70}ms` } as React.CSSProperties}
              >
                <span className="accent-underline text-plum-700 dark:text-gold-400" style={{ "--d": "1050ms" } as React.CSSProperties}>
                  {copy.headlineAccent}
                </span>
              </span>
            </h1>

            <p className="fade-rise lead mt-7 max-w-xl text-muted" style={{ "--d": "520ms" } as React.CSSProperties}>
              {copy.subheadline}
            </p>

            <div className="fade-rise mt-10 flex flex-wrap items-center gap-3" style={{ "--d": "640ms" } as React.CSSProperties}>
              <Magnetic>
                <Button href={hero.primaryCta.href} size="lg" arrow>
                  {copy.startHiring}
                </Button>
              </Magnetic>
              <Button
                href={hero.secondaryCta.href}
                size="lg"
                variant="outline"
                className="ps-2.5"
                icon={null}
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/[0.06] text-ink transition-colors group-hover/btn:bg-gold-400 group-hover/btn:text-night-900 dark:bg-white/10">
                  <PlayIcon size={12} className="translate-x-px rtl:-scale-x-100" />
                </span>
                {copy.howItWorks}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroShowcase
              capabilities={capabilities}
              labels={{
                capabilities: copy.capabilitiesLabel,
                explore: messages.common.explore,
                pause: messages.common.pause,
                play: messages.common.play,
                show: messages.common.showSlide,
              }}
            />
          </div>
        </div>

        <dl
          className="fade-rise mt-16 grid grid-cols-2 border-t border-line sm:mt-20 lg:mt-24 lg:grid-cols-4"
          style={{ "--d": "820ms" } as React.CSSProperties}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse gap-2 py-8 lg:py-10 ${i % 2 === 1 ? "border-s border-line ps-6" : ""} ${
                i >= 2 ? "border-t border-line lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-s lg:ps-8" : ""} ${i > 0 ? "lg:ps-8" : ""}`}
            >
              <dt className="text-sm font-medium text-muted">{stat.label}</dt>
              <dd className="text-[clamp(2.25rem,1.6rem+2.4vw,3.4rem)] font-extrabold leading-none tracking-[-0.045em] text-ink">
                <CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
