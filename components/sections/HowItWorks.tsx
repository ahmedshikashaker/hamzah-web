import { ProcessSection } from "@/components/sections/ProcessSection";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { getLocalizedHowItWorks } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface HowItWorksProps {
  lang: Locale;
}

export function HowItWorks({ lang }: HowItWorksProps) {
  const messages = getMessages(lang);
  const steps = getLocalizedHowItWorks(lang).map(({ step, title, description }) => ({
    step,
    title,
    description,
  }));

  return (
    <section id="how-it-works" aria-labelledby="process-title">
      <div className="shell">
        <div className="relative border-x border-b border-line bg-canvas">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />
          <ProcessSection
            steps={steps}
            labels={{
              badge: messages.howItWorks.badge,
              title: messages.howItWorks.title,
              cta: messages.hero.startHiring,
            }}
            ctaHref="#contact"
          />
        </div>
      </div>
    </section>
  );
}
