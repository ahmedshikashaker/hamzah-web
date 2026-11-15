import Link from "next/link";
import { Lockup } from "@/components/brand/Logo";
import { Clock } from "@/components/day/Clock";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { products, shortName } from "@/lib/products";
import { clocks, siteConfig } from "@/lib/site";

interface FooterProps {
  lang: Locale;
  messages: Messages;
}

export function Footer({ lang, messages }: FooterProps) {
  const { footer, nav } = messages;
  const company = [
    { href: `/${lang}/products`, label: nav.products },
    { href: `/${lang}/services`, label: nav.services },
    { href: `/${lang}/careers`, label: nav.careers },
    { href: `/${lang}#contact`, label: nav.contact },
  ];
  const zones = [
    { zone: clocks.kuwait, label: footer.clockKuwait },
    { zone: clocks.riyadh, label: footer.clockRiyadh },
    { zone: clocks.wyoming, label: footer.clockWyoming },
  ];

  return (
    <Ground as="footer" color={GROUNDS.night} tone="dark" className="pb-16 pt-20 sm:pt-28">
      <div className="shell">
        <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={`/${lang}`} aria-label={nav.home} className="text-[1.6rem]">
              <Lockup />
            </Link>
            <p className="display-s mt-6 max-w-[16ch] text-fg">{footer.line}</p>
          </div>

          <nav aria-label={footer.theDay} className="lg:col-span-4">
            <h2 className="label text-soft">{footer.theDay}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6">
              {products.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/${lang}/products/${product.id}`}
                    className="group flex items-baseline gap-3 border-t border-line py-2.5 text-[0.95rem]"
                  >
                    <span className="time w-[3.1em] text-soft transition-colors duration-300 group-hover:text-gold">
                      {product.time}
                    </span>
                    <span className="font-semibold">{shortName(product, lang)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={footer.company} className="lg:col-span-2">
            <h2 className="label text-soft">{footer.company}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.95rem] font-semibold">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="label text-soft">{footer.reach}</h2>
            <ul className="mt-5 space-y-2.5 text-[0.95rem] font-semibold">
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="nav-link latin-sans">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`} className="nav-link">
                  <span dir="ltr" className="latin-sans">
                    {siteConfig.contact.phone}
                  </span>
                </a>
              </li>
              <li className="latin-sans text-soft">{siteConfig.contact.location}</li>
              <li className="flex gap-5 pt-2">
                <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="nav-link latin-sans">
                  LinkedIn<span className="sr-only"> ({footer.opensNew})</span>
                </a>
                <a href={siteConfig.social.behance} target="_blank" rel="noopener noreferrer" className="nav-link latin-sans">
                  Behance<span className="sr-only"> ({footer.opensNew})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-3 border-t border-line sm:mt-28">
          {zones.map((item, index) => (
            <div key={item.zone} className={`pt-5 ${index > 0 ? "border-s border-line ps-4 sm:ps-8" : ""}`}>
              <dt className="label text-soft">{item.label}</dt>
              <dd className="time mt-2 text-[clamp(2rem,7.2vw,6.5rem)] leading-none">
                <Clock zone={item.zone} />
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-[0.82rem] text-soft">
          <p>
            © {new Date().getFullYear()} <span className="latin-sans">{siteConfig.name}</span>. {footer.rights}
          </p>
          <div className="flex items-center gap-8">
            <LanguageSwitch lang={lang} label={nav.language} />
            <a href="#main" className="link text-fg">
              {footer.top}
              <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </div>
    </Ground>
  );
}
