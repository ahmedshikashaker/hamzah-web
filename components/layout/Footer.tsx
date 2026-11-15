import Link from "next/link";
import { BackToTop } from "@/components/layout/BackToTop";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import Logo from "@/components/ui/Logo";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArrowUpRightIcon, BehanceIcon, LinkedInIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import type { Locale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { productsSuite } from "@/lib/products-data";
import { siteConfig } from "@/lib/site";

interface FooterProps {
  lang: Locale;
}

export function Footer({ lang }: FooterProps) {
  const messages = getMessages(lang);
  const { footer, navigation, common } = messages;
  const year = new Date().getFullYear();
  const isAr = lang === "ar";
  const contactHref = `/${lang}#contact`;

  const enterpriseProducts = productsSuite.filter((p) => p.tier === "enterprise");
  const flagshipProducts = productsSuite.filter((p) => p.tier === "flagship");

  const socials = [
    { href: siteConfig.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: siteConfig.social.behance, label: "Behance", Icon: BehanceIcon },
  ];

  return (
    <footer className="border-t border-[#2f213f] bg-[#120c19] text-[#f6f1fb]">
      <div className="shell">
        <div className="relative border-x border-[#2f213f]">
          <GridCrosshair position="top-left" className="text-lavender-400/60" />
          <GridCrosshair position="top-right" className="text-lavender-400/60" />

          {/* Row 1: Executive Engagement Band */}
          <div className="grid gap-10 border-b border-[#2f213f] bg-[#170f20] p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
            <div className="lg:col-span-8">
              <Eyebrow tone="inverse" index="ENGAGE">
                {footer.ctaBadge}
              </Eyebrow>
              <h2 className="display-2 mt-5 text-white">{footer.ctaTitle}</h2>
              <p className="lead mt-4 max-w-2xl text-night-300">{footer.ctaSubtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <Button variant="gold" size="lg" href={contactHref} arrow>
                {footer.ctaPrimary}
              </Button>
              <Button variant="outline-light" size="lg" href={`/${lang}/products`}>
                {footer.ctaSecondary}
              </Button>
            </div>
          </div>

          {/* Row 2: 4-Column Institutional Directory */}
          <div className="grid divide-y divide-[#2f213f] md:grid-cols-2 md:divide-y-0 lg:grid-cols-12 lg:divide-x">
            {/* Column 1: Corporate Headquarters */}
            <div className="p-8 sm:p-10 lg:col-span-4">
              <Link href={`/${lang}`} className="inline-flex items-center gap-3">
                <Logo inverted className="h-9 w-9 rounded-[4px]" />
                <span className="font-[family-name:var(--font-jakarta)] text-base font-bold tracking-[-0.02em] text-white uppercase">
                  {siteConfig.name}
                </span>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-night-300">{footer.tagline}</p>

              <ul className="mt-7 space-y-3 text-sm text-night-200">
                <li>
                  <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-3 hover:text-gold-300">
                    <MailIcon size={15} className="text-gold-400" />
                    <span className="font-mono text-xs">{siteConfig.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-3 hover:text-gold-300"
                  >
                    <PhoneIcon size={15} className="text-gold-400" />
                    <span dir="ltr" className="font-mono text-xs">
                      {siteConfig.contact.phone}
                    </span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-3">
                  <MapPinIcon size={15} className="text-gold-400" />
                  <span className="font-mono text-xs uppercase">{siteConfig.contact.location}</span>
                </li>
              </ul>

              <div className="mt-7 flex items-center gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (${common.opensInNewTab})`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#3b2852] bg-[#1d1427] text-night-200 transition-colors hover:border-gold-400 hover:bg-gold-400 hover:text-night-900"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Enterprise Core Platforms (01–04) */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-lavender-300 uppercase">
                {isAr ? "المنصات المؤسسية (01–04)" : "ENTERPRISE SUITE (01–04)"}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {enterpriseProducts.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/${lang}/products/${p.id}`}
                      className="group flex items-center justify-between py-0.5 text-night-200 transition-colors hover:text-gold-300"
                    >
                      <span className="inline-flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-gold-400">{p.index}</span>
                        <span>{p.title[lang]}</span>
                      </span>
                      <ArrowUpRightIcon size={13} className="opacity-40 transition-opacity group-hover:opacity-100 rtl:-scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Live Flagship Ventures (05–10) */}
            <div className="p-8 sm:p-10 lg:col-span-3">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-lavender-300 uppercase">
                {isAr ? "المنصات الحية (05–10)" : "LIVE VENTURES (05–10)"}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {flagshipProducts.map((p) => (
                  <li key={p.id}>
                    <a
                      href={p.liveUrl ?? `/${lang}/products/${p.id}`}
                      target={p.liveUrl ? "_blank" : undefined}
                      rel={p.liveUrl ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between py-0.5 text-night-200 transition-colors hover:text-gold-300"
                    >
                      <span className="inline-flex items-baseline gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-gold-400">{p.index}</span>
                        <span>{p.title[lang]}</span>
                      </span>
                      <ArrowUpRightIcon size={13} className="opacity-40 transition-opacity group-hover:opacity-100 rtl:-scale-x-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Corporate Navigation */}
            <div className="p-8 sm:p-10 lg:col-span-2">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] text-lavender-300 uppercase">
                {footer.quickLinks}
              </h3>
              <ul className="mt-5 space-y-2.5 text-sm">
                {[
                  { href: `/${lang}`, label: navigation.home },
                  { href: `/${lang}/products`, label: navigation.products },
                  { href: `/${lang}/services`, label: navigation.services },
                  { href: `/${lang}/careers`, label: navigation.careers },
                  { href: contactHref, label: footer.getInTouch },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block py-0.5 text-night-200 transition-colors hover:text-gold-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Row 3: Governance & Legal Strip */}
          <div className="flex flex-col gap-4 border-t border-[#2f213f] bg-[#170f20] px-8 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <p className="font-mono text-xs text-night-400">
              &copy; {year} {siteConfig.name.toUpperCase()} · {siteConfig.contact.location.toUpperCase()} · {footer.allRightsReserved}
            </p>
            <BackToTop label={common.backToTop} />
          </div>
        </div>
      </div>
    </footer>
  );
}
