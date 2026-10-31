"use client";

import { useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BrandMark } from "@/components/brand/BrandMark";
import { Button } from "@/components/ui/Button";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const locale = resolveLocale(params?.lang);
  const messages = getMessages(locale);
  const copy = messages.notFound;

  // On a hard 404, Next serves an error shell and client-renders a fresh <html>,
  // which drops the class set by the pre-paint theme script: re-apply it.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      const dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", dark);
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
    } catch {
      // Storage unavailable: keep the default theme.
    }
  }, []);

  // A client not-found boundary can't export metadata; keep the tab title honest.
  useEffect(() => {
    document.title = `${copy.title} | ${siteConfig.name}`;
  }, [copy.title]);

  const links = [
    { href: `/${locale}/services`, label: messages.navigation.services },
    { href: `/${locale}/products`, label: messages.navigation.products },
    { href: `/${locale}/careers`, label: messages.navigation.careers },
  ];

  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden pb-20 pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-lines mask-radial absolute inset-0 opacity-80" />
        <div className="absolute -top-40 start-[-10%] h-[560px] w-[560px] rounded-full bg-lavender-400/20 blur-[130px]" />
        <div className="absolute bottom-0 end-[-10%] h-[480px] w-[480px] rounded-full bg-gold-400/12 blur-[130px]" />
      </div>

      <div className="shell relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="fade-rise eyebrow text-accent-text">{copy.badge}</p>
          <h1 className="display-3 fade-rise mt-6 text-ink" style={{ "--d": "80ms" } as React.CSSProperties}>
            {copy.title}
          </h1>
          <p className="fade-rise lead mt-6 max-w-xl text-muted" style={{ "--d": "160ms" } as React.CSSProperties}>
            {copy.body}
          </p>
          <div className="fade-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-4" style={{ "--d": "240ms" } as React.CSSProperties}>
            <Button href={`/${locale}`} size="lg" arrow>
              {copy.cta}
            </Button>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <span className="text-muted">{copy.orExplore}</span>
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="font-semibold text-ink underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="fade-rise hidden lg:col-span-5 lg:block" style={{ "--d": "200ms" } as React.CSSProperties}>
          <div className="bg-brand-card noise relative flex aspect-square items-center justify-center overflow-hidden rounded-[40px] shadow-float ring-1 ring-white/10">
            <div aria-hidden="true" className="grid-lines-light mask-radial absolute inset-0 opacity-70" />
            <span aria-hidden="true" className="absolute top-8 start-8 font-mono text-sm text-white/60">404</span>
            <BrandMark className="float-slow relative w-[56%] text-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
