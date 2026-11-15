import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon, Icon } from "@/components/ui/icons";
import { getServicesForLocale, type LocalizedService } from "@/lib/products-data";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";

interface ServicesBentoGridProps {
  lang: Locale;
  copy: Messages["servicesSection"] & { subtitle?: string };
  exploreLabel: string;
}

/**
 * 8-Service Swiss Capability Matrix — zero gradients, zero neon glows,
 * crisp 1px architectural grid cells with institutional SLA telemetry.
 */
export function ServicesBentoGrid({ lang, copy, exploreLabel }: ServicesBentoGridProps) {
  const services = getServicesForLocale(lang);
  const isAr = lang === "ar";

  return (
    <section id="services-bento" aria-labelledby="services-bento-title">
      <div className="shell">
        <div className="relative border-x border-b border-line bg-canvas">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          {/* Section Coordinate Header */}
          <div className="border-b border-line p-6 sm:p-10 lg:p-14">
            <SectionHeading
              index="03"
              eyebrow={copy.badge}
              title={copy.title}
              lead={copy.subtitle}
              titleId="services-bento-title"
              aside={
                <Button href={`/${lang}/services`} variant="outline" arrow>
                  {copy.viewAll}
                </Button>
              }
            />
          </div>

          {/* 4x2 Swiss Capability Ledger Grid */}
          <Stagger
            className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.05}
          >
            {services.map((service) => (
              <StaggerItem key={service.id} className="bg-canvas">
                <Link
                  href={`/${lang}/services#${service.id}`}
                  className="group flex h-full flex-col justify-between bg-canvas p-6 transition-colors duration-200 hover:bg-surface sm:p-7"
                >
                  <div>
                    {/* Index + Crisp Square Icon */}
                    <div className="flex items-center justify-between border-b border-line pb-4">
                      <span className="font-mono text-xs font-bold text-accent-text tabular">
                        [{service.index}]
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-canvas-2 text-ink transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                        <Icon name={service.icon} size={18} />
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.description}
                    </p>

                    {/* Monochrome Institutional Telemetry Line */}
                    <div className="mt-5 border border-line bg-canvas-2 px-3 py-2 font-mono text-[11px] text-ink-2">
                      {renderServiceTelemetry(service, isAr)}
                    </div>
                  </div>

                  {/* Stack Tags + Action Cell */}
                  <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-4">
                    <ul className="flex flex-wrap gap-1.5" dir="ltr">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-[2px] border border-line bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <span
                      aria-label={exploreLabel}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-line text-ink transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary"
                    >
                      <ArrowUpRightIcon size={14} className="rtl:-scale-x-100" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function renderServiceTelemetry(service: LocalizedService, isAr: boolean) {
  switch (service.id) {
    case "staff-augmentation":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "سرعة الترشيح" : "MATCH SLA"}</span>
          <span className="font-bold text-ink" dir="ltr">24H · TOP 3%</span>
        </div>
      );
    case "software-development":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "اعتمادية التشغيل" : "UPTIME SLA"}</span>
          <span className="font-bold text-ink" dir="ltr">99.98% PROD</span>
        </div>
      );
    case "ui-ux-design":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "معيار الوصول" : "DESIGN SYSTEM"}</span>
          <span className="font-bold text-ink" dir="ltr">WCAG AAA · RTL/LTR</span>
        </div>
      );
    case "cloud-devops":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "مناطق السحابة" : "MULTI-REGION"}</span>
          <span className="font-bold text-ink" dir="ltr">US · EU · GCC &lt;14ms</span>
        </div>
      );
    case "ai-automation":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "أنظمة الذكاء" : "AGENTIC RAG"}</span>
          <span className="font-bold text-ink" dir="ltr">RBAC SCOPED</span>
        </div>
      );
    case "branding":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "الهندسة البصرية" : "IDENTITY GRID"}</span>
          <span className="font-bold text-ink" dir="ltr">SWISS 8PT SPEC</span>
        </div>
      );
    case "qa":
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "تغطية الاختبارات" : "TEST SUITE"}</span>
          <span className="font-bold text-ink" dir="ltr">E2E · CI GATED</span>
        </div>
      );
    case "consultancy":
    default:
      return (
        <div className="flex items-center justify-between">
          <span>{isAr ? "الحوكمة والأمان" : "GOVERNANCE"}</span>
          <span className="font-bold text-ink" dir="ltr">SOC2 / ISO READY</span>
        </div>
      );
  }
}
