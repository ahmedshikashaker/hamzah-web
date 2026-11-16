"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Lockup } from "@/components/brand/Logo";
import { Clock } from "@/components/day/Clock";
import { useScrollApi } from "@/components/providers/SmoothScrollProvider";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { clocks, siteConfig } from "@/lib/site";

interface HeaderProps {
  lang: Locale;
  copy: Messages["nav"];
}

/**
 * The header carries three things: the mark, the way around, and the time in
 * Kuwait. It is transparent at the top of a page, takes the page ground once
 * you scroll, and steps aside while you read downwards.
 */
export function Header({ lang, copy }: HeaderProps) {
  const pathname = usePathname();
  const scroll = useScrollApi();
  const [state, setState] = useState<"top" | "shown" | "hidden">("top");
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggleButton = useRef<HTMLButtonElement>(null);

  const links = [
    { href: `/${lang}/products`, label: copy.products },
    { href: `/${lang}/services`, label: copy.services },
    { href: `/${lang}/careers`, label: copy.careers },
  ];
  const contactHref = `/${lang}#contact`;

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        if (y < 24) setState("top");
        else if (y > last + 6 && y > 320) setState("hidden");
        else if (y < last - 6) setState("shown");
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // The menu closes on navigation, locks the page while open, and keeps focus inside.
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    scroll.lock(open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleButton.current?.focus();
      }
      if (event.key !== "Tab") return;
      const nodes = [
        toggleButton.current,
        ...(panel.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []),
      ].filter(Boolean) as HTMLElement[];
      const first = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        lastNode.focus();
      } else if (!event.shiftKey && document.activeElement === lastNode) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, scroll]);

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <>
      <header
        className="site-header"
        data-state={open ? "top" : state}
        data-open={open ? "true" : undefined}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href={`/${lang}`} aria-label={copy.home} className="relative z-10 text-[1.3rem]">
            <Lockup />
          </Link>

          <nav aria-label={copy.main} className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <ul className="flex items-center gap-9 text-[0.92rem] font-semibold">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className="nav-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-5 sm:gap-7">
            <p className="hidden items-center gap-2 text-[0.8rem] font-semibold md:flex">
              <span className="text-soft">{copy.nowIn}</span>
              <Clock zone={clocks.kuwait} glyph />
            </p>
            {/* The wrapper owns the breakpoint: the switch sets its own display. Narrower phones find it in the menu. */}
            <div className="hidden min-[380px]:block">
              <LanguageSwitch lang={lang} label={copy.language} />
            </div>
            <Link href={contactHref} className="btn hidden !min-h-11 !px-5 !py-2 !text-[0.86rem] lg:inline-flex">
              {copy.start}
            </Link>
            <button
              ref={toggleButton}
              type="button"
              className="menu-toggle lg:hidden"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="text-[0.86rem] font-semibold">{open ? copy.close : copy.menu}</span>
              <span className="menu-toggle-icon" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="site-menu"
        ref={panel}
        className="site-menu on-dark"
        data-open={open ? "true" : "false"}
        inert={!open}
        data-lenis-prevent
      >
        <div className="shell flex min-h-full flex-col justify-between pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <nav aria-label={copy.main}>
            <ul>
              {[...links, { href: contactHref, label: copy.contact }].map((link, index) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="menu-link display-l flex items-baseline justify-between gap-4 py-4"
                    style={{ "--i": index } as React.CSSProperties}
                  >
                    <span>{link.label}</span>
                    <span className="time text-[0.9rem] text-soft">{`0${index + 1}`}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-6 text-sm">
            <div>
              <p className="flex items-center gap-2 font-semibold">
                <span className="text-soft">{copy.nowIn}</span>
                <Clock zone={clocks.kuwait} glyph />
              </p>
              <a href={`mailto:${siteConfig.contact.email}`} className="latin-sans mt-2 block text-soft">
                {siteConfig.contact.email}
              </a>
            </div>
            <LanguageSwitch lang={lang} label={copy.language} onNavigate={() => setOpen(false)} className="text-base" />
          </div>
        </div>
      </div>
    </>
  );
}
