"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, localeLabels, localeNames, locales } from "@/lib/i18n/config";

interface LanguageSwitchProps {
  lang: Locale;
  label: string;
  layoutId?: string;
  tone?: "default" | "inverse";
  onNavigate?: () => void;
  className?: string;
}

export function LanguageSwitch({ lang, label, tone = "default", onNavigate, className = "" }: LanguageSwitchProps) {
  const pathname = usePathname();
  const switchHref = (target: Locale) => pathname?.replace(new RegExp(`^/${lang}(?=/|$)`), `/${target}`) || `/${target}`;

  const frame = tone === "inverse" ? "border-[#2f213f] bg-[#170f20]" : "border-line bg-surface";
  const activeStyle =
    tone === "inverse" ? "bg-[#ffb951] text-[#1e1425]" : "bg-primary text-on-primary";
  const idleStyle =
    tone === "inverse" ? "text-[#9f8cb3] hover:text-[#f6f1fb]" : "text-muted hover:text-ink";

  return (
    <div role="group" aria-label={label} className={`inline-flex items-center rounded-[2px] border p-0.5 ${frame} ${className}`}>
      {locales.map((locale) => {
        const active = locale === lang;
        return (
          <Link
            key={locale}
            href={switchHref(locale)}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "true" : undefined}
            aria-label={localeLabels[locale]}
            onClick={onNavigate}
            className={`inline-flex h-7 min-w-9 items-center justify-center rounded-[2px] px-2.5 text-xs font-semibold transition-colors ${
              active ? activeStyle : idleStyle
            }`}
          >
            {localeNames[locale]}
          </Link>
        );
      })}
    </div>
  );
}
