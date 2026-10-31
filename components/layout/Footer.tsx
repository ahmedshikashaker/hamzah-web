import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { BackToTop } from "@/components/layout/BackToTop";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon, BehanceIcon, LinkedInIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { siteConfig } from "@/lib/site";

interface FooterProps {
  lang: Locale;
}

export function Footer({ lang }: FooterProps) {
  const messages = getMessages(lang);
  const { footer, navigation, common } = messages;
  const year = new Date().getFullYear();
  const contactHref = `/${lang}#contact`;

  const links = [
    { href: `/${lang}`, label: navigation.home },
    { href: `/${lang}/products`, label: navigation.products },
    { href: `/${lang}/services`, label: navigation.services },
    { href: `/${lang}/careers`, label: navigation.careers },
  ];

  const socials = [
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: siteConfig.social.behance, label: "Behance", Icon: BehanceIcon },
  ];

  return (
    <footer className="bg-band noise relative overflow-hidden text-white">
      <div aria-hidden="true" className="grid-lines-light mask-radial pointer-events-none absolute inset-0 opacity-50" />
      <BrandMark
        variant="outline"
        strokeWidth={1}
        className="pointer-events-none absolute -end-40 top-8 w-[720px] max-w-none text-white/[0.07] rtl:-scale-x-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"
      />

      <div className="shell relative pt-24 lg:pt-32">
        <div className="max-w-3xl">
          <Reveal distance={12}>
            <Eyebrow tone="inverse">{footer.ctaBadge}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="display-2 mt-6 text-white">{footer.ctaTitle}</h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lead mt-5 max-w-2xl text-white/70">{footer.ctaSubtitle}</p>
          </Reveal>
          <Reveal delay={0.16} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button variant="gold" size="lg" href={contactHref} arrow>
                {footer.ctaPrimary}
              </Button>
            </Magnetic>
            <Button variant="outline-light" size="lg" href={`/${lang}/products`}>
              {footer.ctaSecondary}
            </Button>
          </Reveal>
        </div>

        <div aria-hidden="true" className="mt-20 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href={`/${lang}`} className="group inline-flex items-center gap-3 rounded-xl">
              <Logo className="h-11 w-11 rounded-xl ring-1 ring-white/15 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6" />
              <span className="font-[family-name:var(--font-jakarta)] text-xl font-bold tracking-[-0.02em]">{siteConfig.name}</span>
            </Link>
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/65">{footer.tagline}</p>
            <div className="mt-8 flex items-center gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (${common.opensInNewTab})`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/75 transition-[color,background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-gold-400 hover:bg-gold-400 hover:text-night-900"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label={footer.quickLinks} className="md:col-span-3">
            <h3 className="eyebrow text-white/45">{footer.quickLinks}</h3>
            <ul className="mt-6 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 rounded-md text-[0.95rem] text-white/75 transition-colors hover:text-white"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 start-0 h-px w-full origin-left scale-x-0 bg-gold-400 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 rtl:origin-right" />
                    </span>
                    <ArrowUpRightIcon size={14} className="opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 rtl:-scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="eyebrow text-white/45">{footer.contactUs}</h3>
            <ul className="mt-6 space-y-4 text-[0.95rem]">
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="group inline-flex items-center gap-3 rounded-md text-white/80 hover:text-white">
                  <MailIcon size={17} className="text-gold-300" />
                  <span className="underline-offset-4 group-hover:underline">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="group inline-flex items-center gap-3 rounded-md text-white/80 hover:text-white"
                >
                  <PhoneIcon size={17} className="text-gold-300" />
                  <span dir="ltr" className="underline-offset-4 group-hover:underline">
                    {siteConfig.contact.phone}
                  </span>
                </a>
              </li>
              <li className="inline-flex items-center gap-3 text-white/80">
                <MapPinIcon size={17} className="text-gold-300" />
                {siteConfig.contact.location}
              </li>
            </ul>
            <Button href={contactHref} variant="outline-light" size="sm" className="mt-8" arrow>
              {footer.getInTouch}
            </Button>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/50">
            &copy; {year} {siteConfig.name}. {footer.allRightsReserved}
          </p>
          <BackToTop label={common.backToTop} />
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative select-none overflow-hidden" dir="ltr">
        <p
          className="translate-y-[22%] text-center font-[family-name:var(--font-jakarta)] text-[21vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.12)" }}
        >
          Hamzah
        </p>
      </div>
    </footer>
  );
}
