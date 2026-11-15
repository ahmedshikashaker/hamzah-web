"use client";

import { useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Arrow } from "@/components/ui/Lines";
import { fontVariables } from "@/lib/fonts";
import { getDirection, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const locale = resolveLocale(params?.lang);
  const messages = getMessages(locale);
  const copy = messages.notFound;

  // On a hard 404 Next client-renders a fresh <html>, which drops what the
  // layout put on it: restore the fonts, language and direction.
  useLayoutEffect(() => {
    const root = document.documentElement;
    fontVariables.split(" ").forEach((name) => root.classList.add(name));
    root.lang = locale;
    root.dir = getDirection(locale);
  }, [locale]);

  // A client not-found boundary can't export metadata; keep the tab title honest.
  useEffect(() => {
    document.title = `${copy.title} | ${siteConfig.name}`;
  }, [copy.title]);

  const links = [
    { href: `/${locale}/products`, label: messages.nav.products },
    { href: `/${locale}/services`, label: messages.nav.services },
    { href: `/${locale}/careers`, label: messages.nav.careers },
  ];

  return (
    <section
      className="ground relative flex min-h-[100svh] items-end pb-[clamp(5rem,12vh,8rem)] pt-40"
      data-ground="#1a1021"
      data-tone="dark"
      data-first=""
      style={{ "--g": "#1a1021" } as React.CSSProperties}
    >
      <div className="shell">
        <p className="time scene-time fade-up text-gold" aria-hidden="true">
          {copy.time}
        </p>
        <h1 className="display-l fade-up mt-8 max-w-[14ch]" style={{ "--d": "120ms" } as React.CSSProperties}>
          {copy.title}
        </h1>
        <p className="body-l fade-up mt-6 max-w-[32rem] text-soft" style={{ "--d": "220ms" } as React.CSSProperties}>
          {copy.body}
        </p>
        <div className="fade-up mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "320ms" } as React.CSSProperties}>
          <Link href={`/${locale}`} className="btn">
            {copy.cta}
          </Link>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem]">
            <span className="text-soft">{copy.or}</span>
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="link">
                {link.label}
                <Arrow />
              </Link>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
