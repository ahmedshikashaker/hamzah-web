import { Reveal } from "@/components/motion/Reveal";
import { ScrollWords } from "@/components/motion/ScrollWords";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { ClockIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface StatementProps {
  lang: Locale;
}

/** Architectural editorial statement — word-by-word scroll illumination on solid tonal surface. */
export function Statement({ lang }: StatementProps) {
  const { proofStrip } = getMessages(lang);

  return (
    <section aria-labelledby="statement-title">
      <div className="shell">
        <div className="relative grid border-x border-b border-line bg-surface lg:grid-cols-12">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          <div className="border-b border-line p-6 sm:p-10 lg:col-span-3 lg:border-b-0 lg:border-e lg:p-14">
            <Reveal distance={12} className="lg:sticky lg:top-28">
              <Eyebrow>{proofStrip.badge}</Eyebrow>
            </Reveal>
          </div>

          <div className="p-6 sm:p-10 lg:col-span-9 lg:p-14">
            <div className="sr-only">
              <h2 id="statement-title">{proofStrip.title}</h2>
              <p>{proofStrip.subtitle}</p>
            </div>
            <div aria-hidden="true">
              <ScrollWords
                text={proofStrip.title}
                trailing={proofStrip.subtitle}
                className="text-[clamp(1.85rem,1.15rem+2.3vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.035em] text-ink"
                trailingClassName="text-muted"
              />
            </div>

            <Reveal className="mt-12 flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-2 sm:items-center">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-line bg-canvas text-ink sm:mt-0">
                  <ClockIcon size={15} />
                </span>
                <span>{proofStrip.note}</span>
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
