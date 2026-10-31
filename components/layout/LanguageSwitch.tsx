"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import { Locale, localeLabels, localeNames, locales } from "@/lib/i18n/config";
import { SPRING_SNAPPY } from "@/lib/motion";

interface LanguageSwitchProps {
  lang: Locale;
  label: string;
  /** Unique per mounted instance so shared-layout thumbs don't cross-animate. */
  layoutId: string;
  tone?: "default" | "inverse";
  onNavigate?: () => void;
  className?: string;
}

export function LanguageSwitch({ lang, label, layoutId, tone = "default", onNavigate, className = "" }: LanguageSwitchProps) {
  const pathname = usePathname();
  const switchHref = (target: Locale) => pathname?.replace(new RegExp(`^/${lang}(?=/|$)`), `/${target}`) || `/${target}`;

  const track = tone === "inverse" ? "border-white/15 bg-white/[0.04]" : "border-line bg-surface-2/60";
  const thumb = tone === "inverse" ? "bg-white" : "bg-surface shadow-[0_1px_3px_rgba(30,20,37,0.12)] dark:bg-white/10";
  const activeText = tone === "inverse" ? "text-night-900" : "text-ink";
  const idleText = tone === "inverse" ? "text-white/65 hover:text-white" : "text-muted hover:text-ink";

  return (
    <div role="group" aria-label={label} className={`relative inline-flex items-center rounded-full border p-1 ${track} ${className}`}>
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
            className={`relative inline-flex h-8 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors ${
              active ? activeText : idleText
            }`}
          >
            {active ? (
              <m.span layoutId={layoutId} transition={SPRING_SNAPPY} className={`absolute inset-0 rounded-full ${thumb}`} />
            ) : null}
            <span className="relative">{localeNames[locale]}</span>
          </Link>
        );
      })}
    </div>
  );
}
