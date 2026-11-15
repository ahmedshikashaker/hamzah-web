import { Marquee } from "@/components/motion/Marquee";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { trustedClients } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface TrustedByProps {
  lang: Locale;
}

export function TrustedBy({ lang }: TrustedByProps) {
  const { trustedBy } = getMessages(lang);
  const isAr = lang === "ar";

  return (
    <section aria-labelledby="trusted-title">
      <div className="shell">
        <div className="relative grid border-x border-b border-line bg-canvas-2 lg:grid-cols-12">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          {/* Institutional Label Cell */}
          <div className="flex flex-col justify-center border-b border-line px-6 py-6 sm:px-8 lg:col-span-4 lg:border-b-0 lg:border-e">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              {isAr ? "شركاء المؤسسات · +100 جهة" : "INSTITUTIONAL ROSTER · 100+ ENTERPRISES"}
            </span>
            <h2 id="trusted-title" className="mt-1.5 text-sm font-semibold leading-snug text-ink">
              {trustedBy.title}
            </h2>
          </div>

          {/* Monochrome Architectural Logo Marquee */}
          <div className="flex items-center overflow-hidden py-6 lg:col-span-8">
            <Marquee duration={42} label={trustedBy.title}>
              <ul className="flex items-center">
                {trustedClients.map((client) => (
                  <li
                    key={client.name}
                    className="group flex items-center gap-3.5 border-e border-line px-8 sm:px-11"
                  >
                    <span
                      role={client.wordmark ? "img" : undefined}
                      aria-label={client.wordmark ? client.name : undefined}
                      aria-hidden={client.wordmark ? undefined : true}
                      className="logo-mask text-muted transition-colors duration-300 group-hover:text-ink"
                      style={{
                        width: client.mark.w,
                        height: client.mark.h,
                        WebkitMaskImage: `url(${client.mark.src})`,
                        maskImage: `url(${client.mark.src})`,
                      }}
                    />
                    {client.wordmark ? null : (
                      <span className="whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-wider text-muted transition-colors duration-300 group-hover:text-ink">
                        {client.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
