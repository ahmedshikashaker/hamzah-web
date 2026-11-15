import { BrandMark } from "@/components/brand/BrandMark";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { SelectivityGrid } from "@/components/sections/SelectivityGrid";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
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
    <section aria-labelledby="why-title">
      <div className="shell">
        <div className="relative overflow-hidden border-x border-b border-[#2f213f] bg-[#170f20] text-[#f6f1fb]">
          <GridCrosshair position="bottom-left" className="text-lavender-400/50" />
          <GridCrosshair position="bottom-right" className="text-lavender-400/50" />

          <BrandMark
            variant="outline"
            strokeWidth={1}
            className="pointer-events-none absolute -bottom-24 -start-36 w-[560px] max-w-none text-lavender-400/[0.06] rtl:-scale-x-100"
          />

          <div className="border-b border-[#2f213f] p-6 sm:p-10 lg:p-14">
            <SectionHeading
              tone="inverse"
              index="04"
              eyebrow={messages.whyHamzah.badge}
              title={messages.whyHamzah.title}
              titleId="why-title"
            />
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left 5-Col Selectivity Matrix Cell */}
            <Reveal
              className="border-b border-[#2f213f] bg-[#120c19] p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-e lg:p-12"
              variant="fade-up"
            >
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="mb-4 flex items-center justify-between border-b border-[#2f213f] pb-3 font-mono text-[11px] uppercase tracking-wider text-lavender-300">
                    <span>VETTING FILTER · N=100</span>
                    <span className="font-bold text-gold-400">3 ACCEPTED</span>
                  </div>
                  <div className="max-w-[300px] py-2">
                    <SelectivityGrid />
                  </div>
                </div>

                <div className="mt-10 border-t border-[#2f213f] pt-8">
                  <div className="flex flex-wrap items-end gap-x-4 gap-y-2">
                    <span className="font-mono text-[clamp(4rem,3rem+4.5vw,6.25rem)] font-bold leading-[0.86] tracking-[-0.05em] text-gold-400 tabular">
                      <CountUp value={lead.stat} from={100} duration={2.2} />
                    </span>
                    <span className="eyebrow mb-2 text-lavender-300">{lead.statLabel}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.02em] text-white">{lead.title}</h3>
                  <p className="mt-2.5 max-w-md text-[0.95rem] leading-relaxed text-night-300">
                    {lead.description}
                  </p>
                </div>
              </article>
            </Reveal>

            {/* Right 7-Col Institutional Proof Ledger */}
            <Stagger as="ul" className="divide-y divide-[#2f213f] lg:col-span-7" stagger={0.07}>
              {rest.map((item) => (
                <StaggerItem
                  as="li"
                  key={item.title}
                  className="group grid grid-cols-[96px_1fr] gap-6 bg-[#170f20] p-6 transition-colors duration-200 hover:bg-[#1d1427] sm:grid-cols-[148px_1fr] sm:gap-8 sm:p-10"
                >
                  <div>
                    <span className="block font-mono text-[2rem] font-bold leading-none tracking-[-0.04em] text-gold-400 tabular sm:text-[2.5rem]">
                      <CountUp value={item.stat} />
                    </span>
                    <span className="eyebrow mt-2.5 block text-lavender-300">{item.statLabel}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-[-0.015em] text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-night-300">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
