"use client";

import { useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BrandMark } from "@/components/brand/BrandMark";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const locale = resolveLocale(params?.lang);
  const messages = getMessages(locale);
  const copy = messages.notFound;

  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      const dark = stored
        ? stored === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", dark);
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
    } catch {
      // Storage unavailable: keep default theme.
    }
  }, []);

  useEffect(() => {
    document.title = `${copy.title} | ${siteConfig.name}`;
  }, [copy.title]);

  const links = [
    { href: `/${locale}/products`, label: messages.navigation.products },
    { href: `/${locale}/services`, label: messages.navigation.services },
    { href: `/${locale}/careers`, label: messages.navigation.careers },
  ];

  return (
    <section className="pt-16">
      <div className="shell">
        <div className="relative grid min-h-[80svh] border-x border-b border-line bg-canvas lg:grid-cols-12">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          <div className="flex flex-col justify-center border-b border-line p-6 sm:p-10 lg:col-span-7 lg:border-b-0 lg:border-e lg:p-14">
            <p className="fade-rise eyebrow text-muted">{copy.badge}</p>
            <h1
              className="display-3 fade-rise mt-5 text-ink"
              style={{ "--d": "80ms" } as React.CSSProperties}
            >
              {copy.title}
            </h1>
            <p
              className="fade-rise lead mt-5 max-w-xl text-muted"
              style={{ "--d": "160ms" } as React.CSSProperties}
            >
              {copy.body}
            </p>
            <div
              className="fade-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ "--d": "240ms" } as React.CSSProperties}
            >
              <Button href={`/${locale}`} size="lg" arrow>
                {copy.cta}
              </Button>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="text-muted">{copy.orExplore}</span>
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-semibold text-ink underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden items-center justify-center bg-[#120c19] p-12 lg:col-span-5 lg:flex">
            <div className="relative flex aspect-square w-full max-w-[360px] items-center justify-center border border-[#2f213f] bg-[#170f20]">
              <span className="absolute start-5 top-5 font-mono text-xs font-semibold text-gold-400">
                HTTP // 404
              </span>
              <BrandMark variant="outline" strokeWidth={1.2} className="w-[54%] text-lavender-300/80" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
