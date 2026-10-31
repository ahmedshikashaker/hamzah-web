import { ProcessSection } from "@/components/sections/ProcessSection";
import { getLocalizedHowItWorks } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface HowItWorksProps {
  lang: Locale;
}

export function HowItWorks({ lang }: HowItWorksProps) {
  const messages = getMessages(lang);
  const steps = getLocalizedHowItWorks(lang).map(({ step, title, description }) => ({ step, title, description }));

  return (
    <section id="how-it-works" aria-labelledby="process-title" className="relative bg-canvas-2 py-24 lg:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent" />
      <div className="shell">
        <ProcessSection
          steps={steps}
          labels={{ badge: messages.howItWorks.badge, title: messages.howItWorks.title, cta: messages.hero.startHiring }}
          ctaHref="#contact"
        />
      </div>
    </section>
  );
}
