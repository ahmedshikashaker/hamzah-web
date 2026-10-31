import { BrandMark } from "@/components/brand/BrandMark";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SelectivityGrid } from "@/components/sections/SelectivityGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getLocalizedWhyHamzah } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface WhyHamzahProps {
  lang: Locale;
}

export function WhyHamzah({ lang }: WhyHamzahProps) {
  const messages = getMessages(lang);
  const [lead, ...rest] = getLocalizedWhyHamzah(lang);

  return (
    <section aria-labelledby="why-title" className="bg-band noise relative overflow-hidden py-24 text-white lg:py-32">
      <div aria-hidden="true" className="grid-lines-light mask-radial pointer-events-none absolute inset-0 opacity-50" />
      <BrandMark
        variant="outline"
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-24 -start-40 w-[680px] max-w-none text-white/[0.06] rtl:-scale-x-100"
      />

      <div className="shell relative">
        <SectionHeading
          tone="inverse"
          index="03"
          eyebrow={messages.whyHamzah.badge}
          title={messages.whyHamzah.title}
          titleId="why-title"
        />

        <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5" variant="fade-up">
            <article className="relative flex h-full flex-col overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <div
                aria-hidden="true"
                className="absolute -end-20 -top-20 h-64 w-64 rounded-full bg-gold-400/20 blur-[80px]"
              />
              <div className="relative max-w-[320px]">
                <SelectivityGrid />
              </div>
              <div className="relative mt-auto pt-10">
                <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                  <span className="text-gold-gradient text-[clamp(4.25rem,3rem+5vw,6.75rem)] font-extrabold leading-[0.85] tracking-[-0.06em]">
                    <CountUp value={lead.stat} from={100} duration={2.2} />
                  </span>
                  <span className="eyebrow mb-2 text-white/55">{lead.statLabel}</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-[-0.02em]">{lead.title}</h3>
                <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-white/70">{lead.description}</p>
              </div>
            </article>
          </Reveal>

          <Stagger as="ul" className="border-y border-white/10 lg:col-span-7" stagger={0.07}>
            {rest.map((item) => (
              <StaggerItem
                as="li"
                key={item.title}
                className="group relative grid grid-cols-[88px_1fr] gap-5 border-b border-white/10 py-7 last:border-b-0 sm:grid-cols-[136px_1fr] sm:gap-8 sm:py-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -inset-x-4 rounded-2xl bg-white/[0.035] opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:-inset-x-6"
                />
                <div className="relative">
                  <span className="block text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-gold-300 sm:text-[2.6rem]">
                    <CountUp value={item.stat} />
                  </span>
                  <span className="eyebrow mt-3 block text-white/45">{item.statLabel}</span>
                </div>
                <div className="relative">
                  <h3 className="text-lg font-semibold tracking-[-0.015em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1 rtl:group-hover:-translate-x-1 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-white/65">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
