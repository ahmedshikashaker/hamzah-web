"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, localeLabels, localeNames, locales } from "@/lib/i18n/config";

interface LanguageSwitchProps {
  lang: Locale;
  label: string;
  className?: string;
  onNavigate?: () => void;
}

/** "EN / ع" — the other language is one tap away, on the same page. */
export function LanguageSwitch({ lang, label, className = "", onNavigate }: LanguageSwitchProps) {
  const pathname = usePathname();
  const hrefFor = (target: Locale) =>
    pathname?.replace(new RegExp(`^/${lang}(?=/|$)`), `/${target}`) || `/${target}`;

  return (
    <div role="group" aria-label={label} className={`inline-flex items-center gap-1.5 text-sm font-semibold ${className}`}>
      {locales.map((locale, index) => {
        const active = locale === lang;
        return (
          <span key={locale} className="inline-flex items-center gap-1.5">
            {index > 0 ? (
              <span aria-hidden="true" className="opacity-40">
                /
              </span>
            ) : null}
            <Link
              href={hrefFor(locale)}
              hrefLang={locale}
              lang={locale}
              title={localeLabels[locale]}
              aria-current={active ? "true" : undefined}
              onClick={onNavigate}
              className={`inline-flex min-h-9 min-w-7 items-center justify-center transition-opacity duration-300 ${
                active ? "opacity-100" : "opacity-55 hover:opacity-100"
              } ${locale === "ar" ? "font-[family-name:var(--font-plex-arabic)] text-[1.05em]" : "latin-sans"}`}
            >
              {localeNames[locale]}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
