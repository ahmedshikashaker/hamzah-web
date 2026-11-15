import { CountUp } from "@/components/motion/CountUp";
import { HeroShowreelTrigger } from "@/components/sections/HeroShowreelTrigger";
import { HeroEcosystemLoader } from "@/components/three/HeroEcosystemLoader";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { brandIdentity } from "@/lib/products-data";

interface HeroProps {
  lang: Locale;
}

export function Hero({ lang }: HeroProps) {
  const { hero } = getMessages(lang);
  const isAr = lang === "ar";

  return (
    <section aria-labelledby="hero-title" className="pt-16">
      <div className="shell">
        <div className="relative border-x border-b border-line bg-canvas">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          {/* Row 1: Institutional Operational Telemetry Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-canvas-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted sm:px-8">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 bg-gold-400 animate-pulse-dot" />
              <span className="font-semibold text-ink">
                {isAr
                  ? "البنية الهندسية العالمية · استوديو المنصات المؤسسية"
                  : "GLOBAL ENGINEERING INFRASTRUCTURE & VENTURE STUDIO"}
              </span>
            </div>
            <div className="hidden items-center gap-6 md:flex">
              <span>{isAr ? "المقر الرئيسي: وايومنغ، أمريكا" : "HQ: WYOMING, USA"}</span>
              <span aria-hidden="true" className="text-line-strong">|</span>
              <span className="font-semibold text-accent-text">{isAr ? "تغطية +80 دولة" : "80+ COUNTRIES"}</span>
              <span aria-hidden="true" className="text-line-strong">|</span>
              <span>{isAr ? "ترشيح خلال 24 ساعة" : "24H DEPLOYMENT SLA"}</span>
            </div>
          </div>

          {/* Row 2: 12-Column Split Architectural Hero */}
          <div className="grid border-b border-line lg:grid-cols-12">
            {/* Left 7 Columns: Monumental Swiss Corporate Typography */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:border-e lg:border-line lg:p-14">
              <div>
                <div className="inline-flex items-center gap-2.5 border border-line bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span className="h-1.5 w-1.5 bg-plum-700 dark:bg-gold-400" />
                  <span className="font-bold text-accent-text">00</span>
                  <span aria-hidden="true">/</span>
                  <span>{hero.badge}</span>
                </div>

                <h1 id="hero-title" className="display-1 mt-7 max-w-[18ch] text-ink">
                  {isAr ? (
                    <>
                      ابنِ منتجك مع فريق ينجز بسرعة{" "}
                      <span className="text-plum-700 dark:text-gold-400">ويتوسع بثبات.</span>
                    </>
                  ) : (
                    <>
                      Build your product with a team that{" "}
                      <span className="text-plum-700 dark:text-gold-400">
                        ships fast &amp; scales cleanly.
                      </span>
                    </>
                  )}
                </h1>

                <p className="lead mt-6 max-w-2xl text-muted">
                  {isAr
                    ? "منصات برمجية جاهزة للإطلاق وأفضل المواهب التقنية حول العالم. تدمج شركة حمزة (Hamzah LLC) نخبة أفضل 3% من المهندسين ضمن فرق الشركات خلال 24 ساعة، وتطوّر أنظمة مؤسسية تعمل فعلياً في أمريكا وأوروبا والخليج."
                    : "Ready-to-launch platforms & elite remote talent. Hamzah LLC embeds top-3% vetted engineers into enterprise teams within 24 hours and builds production-grade software ecosystems deployed across the US, Europe, and the GCC."}
                </p>
              </div>

              {/* Action Matrix */}
              <div className="mt-10 border-t border-line pt-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Button href="#contact" size="lg" arrow>
                    {hero.startHiring}
                  </Button>
                  <Button href={`/${lang}/products`} variant="outline" size="lg" arrow>
                    {hero.exploreProducts}
                  </Button>
                  <HeroShowreelTrigger
                    label={isAr ? "مشاهدة العرض التنفيذي" : "Executive Briefing"}
                  />
                </div>

                {/* Operational Guarantees */}
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <span>
                    <span className="text-accent-text">■</span>{" "}
                    {isAr ? "قبول أعلى 3% فقط" : "TOP 3% VETTING"}
                  </span>
                  <span>
                    <span className="text-accent-text">■</span>{" "}
                    {isAr ? "تداخل زمني +4 ساعات" : "4+ HRS OVERLAP"}
                  </span>
                  <span>
                    <span className="text-accent-text">■</span>{" "}
                    {isAr ? "10 منصات جاهزة وحية" : "10 LIVE & ENTERPRISE PLATFORMS"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Real 3D World Globe Map on Official Aubergine Stage */}
            <div className="relative flex min-h-[410px] flex-col justify-between bg-[#120c19] text-[#f6f1fb] lg:col-span-5 lg:min-h-[550px]">
              {/* Top Cartographic Coordinate Strip */}
              <div className="relative z-10 flex items-center justify-between border-b border-[#2f213f] bg-[#170f20] px-5 py-3 font-mono text-[10px] tracking-[0.14em] text-lavender-300 uppercase">
                <span>{isAr ? "خريطة العالم التفاعلية · اسحب للتدوير" : "WORLD MAP · DRAG TO EXPLORE"}</span>
                <span className="inline-flex items-center gap-1.5 text-gold-300">
                  <span className="h-1.5 w-1.5 bg-gold-400" />
                  80+ COUNTRIES
                </span>
              </div>

              {/* Interactive Real World 3D Continent Map */}
              <div className="relative flex-1 min-h-[310px]">
                <HeroEcosystemLoader />
              </div>

              {/* Bottom Regional Hub Telemetry Readout */}
              <div className="relative z-10 grid grid-cols-3 divide-x divide-[#2f213f] border-t border-[#2f213f] bg-[#170f20] font-mono text-[10px] uppercase">
                <div className="p-3.5">
                  <span className="block text-lavender-300">NORTH AMERICA</span>
                  <span className="mt-1 block font-bold text-gold-300">WYOMING · HQ</span>
                </div>
                <div className="p-3.5">
                  <span className="block text-lavender-300">GCC &amp; MENA</span>
                  <span className="mt-1 block font-bold text-white">RIYADH · KUWAIT · DUBAI</span>
                </div>
                <div className="p-3.5">
                  <span className="block text-lavender-300">EUROPE &amp; APAC</span>
                  <span className="mt-1 block font-bold text-white">LONDON · FRANKFURT · SG</span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: 5-Column Swiss Metrics Ledger */}
          <dl className="grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
            {brandIdentity.metrics.map((metric, idx) => (
              <div
                key={metric.value}
                className={`flex flex-col justify-between bg-canvas p-6 transition-colors hover:bg-surface sm:p-7 ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                  <span className="font-bold text-accent-text">0{idx + 1}</span>
                  <span className="uppercase">{metric.sublabel[lang]}</span>
                </div>
                <dd className="mt-5 font-[family-name:var(--font-jakarta)] text-3xl font-bold tracking-[-0.04em] text-ink tabular sm:text-4xl">
                  <CountUp value={metric.value} duration={1.8} />
                </dd>
                <dt className="mt-2 text-xs font-medium leading-snug text-muted">
                  {metric.label[lang]}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
