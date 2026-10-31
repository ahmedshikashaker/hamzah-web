import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Button } from "@/components/ui/Button";
import { ClockIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface StatementProps {
  lang: Locale;
}

/** Editorial interlude: the promise, lit word by word as the reader scrolls. */
export function Statement({ lang }: StatementProps) {
  const { proofStrip } = getMessages(lang);

  return (
    <section aria-labelledby="statement-title" className="relative py-24 lg:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <Reveal distance={12} className="lg:sticky lg:top-32">
              <Eyebrow index="01">{proofStrip.badge}</Eyebrow>
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <div className="sr-only">
              <h2 id="statement-title">{proofStrip.title}</h2>
              <p>{proofStrip.subtitle}</p>
            </div>
            <div aria-hidden="true">
              <ScrollWords
                text={proofStrip.title}
                trailing={proofStrip.subtitle}
                className="text-[clamp(1.9rem,1.15rem+2.6vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.035em] text-ink"
                trailingClassName="text-muted"
              />
            </div>

            <Reveal className="mt-14 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-3 text-[0.98rem] leading-relaxed text-ink-2 sm:items-center">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-700 dark:text-gold-300 sm:mt-0">
                  <ClockIcon size={18} />
                </span>
                {proofStrip.note}
              </p>
              <Button href={`/${lang}/services`} variant="outline" arrow className="self-start sm:self-auto">
                {proofStrip.cta}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
