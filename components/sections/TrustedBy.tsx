import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { trustedClients } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface TrustedByProps {
  lang: Locale;
}

export function TrustedBy({ lang }: TrustedByProps) {
  const { trustedBy } = getMessages(lang);

  return (
    <section aria-labelledby="trusted-title" className="relative py-20 lg:py-24">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6" distance={16}>
            <h2 id="trusted-title">
              <Eyebrow>{trustedBy.title}</Eyebrow>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.06} distance={16}>
            <p className="max-w-xl text-[0.98rem] leading-relaxed text-muted lg:ms-auto">{trustedBy.subtitle}</p>
          </Reveal>
        </div>
      </div>

      <Reveal variant="fade" delay={0.1} className="mt-12">
        <Marquee duration={46} label={trustedBy.title}>
          <ul className="flex items-center">
            {trustedClients.map((client) => (
              <li key={client.name} className="group flex items-center gap-3.5 px-8 sm:px-12">
                <span
                  role={client.wordmark ? "img" : undefined}
                  aria-label={client.wordmark ? client.name : undefined}
                  aria-hidden={client.wordmark ? undefined : true}
                  className="logo-mask text-night-700/75 transition-colors duration-500 group-hover:text-plum-700 dark:text-white/65 dark:group-hover:text-gold-300"
                  style={{
                    width: client.mark.w,
                    height: client.mark.h,
                    WebkitMaskImage: `url(${client.mark.src})`,
                    maskImage: `url(${client.mark.src})`,
                  }}
                />
                {client.wordmark ? null : (
                  <span className="whitespace-nowrap text-[0.95rem] font-semibold tracking-[-0.01em] text-night-700/75 transition-colors duration-500 group-hover:text-plum-700 dark:text-white/65 dark:group-hover:text-gold-300">
                    {client.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Marquee>
      </Reveal>
    </section>
  );
}
