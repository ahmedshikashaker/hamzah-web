"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useScroll } from "framer-motion";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { siteConfig } from "@/lib/site";

interface HeaderProps {
  lang: Locale;
  navigation: Messages["navigation"];
  common: Messages["common"];
}

export function Header({ lang, navigation, common }: HeaderProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  const { scrollYProgress } = useScroll();

  const items = [
    { href: "/", label: navigation.home, code: "01", count: undefined },
    { href: "/products", label: navigation.products, code: "02", count: "10" },
    { href: "/services", label: navigation.services, code: "03", count: "08" },
    { href: "/careers", label: navigation.careers, code: "04", count: undefined },
  ];

  const localPath = pathname.replace(new RegExp(`^/${lang}`), "") || "/";
  const isActive = (href: string) => (href === "/" ? localPath === "/" : localPath.startsWith(href));
  const hrefFor = (href: string) => `/${lang}${href === "/" ? "" : href}`;
  const contactHref = `/${lang}#contact`;

  const closeMenu = (restoreFocus = false) => {
    setMenuPath(null);
    if (restoreFocus) menuButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/95 backdrop-blur-md">
        <div className="shell">
          <div className="relative flex h-16 items-stretch justify-between border-x border-line">
            {/* Official Hamzah Brand Cell */}
            <Link
              href={`/${lang}`}
              onClick={() => closeMenu()}
              className="group flex items-center gap-3.5 border-e border-line px-4 transition-colors hover:bg-surface sm:px-6"
            >
              <Logo className="h-8 w-8 rounded-[4px]" />
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-jakarta)] text-sm font-bold tracking-[-0.02em] text-ink uppercase">
                  {siteConfig.name}
                </span>
                <span className="hidden font-mono text-[10px] tracking-[0.14em] text-muted uppercase sm:block">
                  {lang === "ar" ? "وايومنغ · الولايات المتحدة" : "WYOMING, USA · GLOBAL"}
                </span>
              </div>
            </Link>

            {/* Architectural Navigation Cells */}
            <nav aria-label={common.mainNavigation} className="hidden items-stretch lg:flex">
              <ul className="flex items-stretch divide-x divide-line border-e border-line">
                {items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href} className="relative flex items-stretch">
                      <Link
                        href={hrefFor(item.href)}
                        aria-current={active ? "page" : undefined}
                        className={`relative flex items-center gap-2 px-5 text-[0.86rem] font-semibold transition-colors ${
                          active ? "bg-surface text-ink" : "text-muted hover:bg-surface/60 hover:text-ink"
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            active ? "text-accent-text" : "text-muted"
                          }`}
                        >
                          {item.code}
                        </span>
                        <span>{item.label}</span>
                        {item.count ? (
                          <span className="border border-line bg-canvas-2 px-1.5 py-0.5 font-mono text-[10px] text-accent-text">
                            {item.count}
                          </span>
                        ) : null}
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-primary"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Controls Cell */}
            <div className="ms-auto flex items-center gap-2.5 px-3 sm:px-5">
              <div className="hidden items-center gap-2 sm:flex">
                <LanguageSwitch lang={lang} label={common.language} onNavigate={() => closeMenu()} />
              </div>
              <ThemeToggle labels={common} />
              <div className="hidden md:flex">
                <Button href={contactHref} size="sm" className="h-9 px-4" arrow>
                  {navigation.hireTalent}
                </Button>
              </div>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => (menuOpen ? closeMenu() : setMenuPath(pathname))}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? common.closeMenu : common.openMenu}
                className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-line bg-surface text-ink lg:hidden"
              >
                <span className="relative block h-3 w-4" aria-hidden="true">
                  <m.span
                    className="absolute inset-x-0 top-0 h-[1.5px] bg-current"
                    animate={menuOpen ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                  <m.span
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-current"
                    animate={menuOpen ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                </span>
              </button>
            </div>

            {/* Solid Brand Scroll Progress Hairline */}
            <m.span
              aria-hidden="true"
              style={{ scaleX: scrollYProgress }}
              className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-primary rtl:origin-right"
            />
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={common.menu}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 top-16 z-40 flex flex-col overflow-y-auto border-t border-line bg-canvas text-ink lg:hidden"
          >
            <div className="shell flex flex-1 flex-col border-x border-line py-8">
              <nav aria-label={common.mainNavigation}>
                <ul className="divide-y divide-line border-y border-line">
                  {items.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={hrefFor(item.href)}
                          onClick={() => closeMenu()}
                          aria-current={active ? "page" : undefined}
                          className="flex items-baseline justify-between px-4 py-5 transition-colors hover:bg-surface"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-xs font-bold text-accent-text">{item.code}</span>
                            <span className="text-2xl font-bold tracking-[-0.03em] text-ink">{item.label}</span>
                          </div>
                          {item.count ? (
                            <span className="border border-line px-2 py-0.5 font-mono text-xs text-accent-text">
                              {item.count}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-auto space-y-6 px-4 pt-8">
                <Button href={contactHref} size="lg" className="w-full" arrow onClick={() => closeMenu()}>
                  {navigation.hireTalent}
                </Button>
                <div className="grid gap-3 border-t border-line pt-6 text-sm text-muted sm:grid-cols-2">
                  <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2.5 hover:text-ink">
                    <MailIcon size={15} />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 hover:text-ink"
                  >
                    <PhoneIcon size={15} />
                    <span dir="ltr">{siteConfig.contact.phone}</span>
                  </a>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-5">
                  <LanguageSwitch lang={lang} label={common.language} onNavigate={() => closeMenu()} />
                  <span className="font-mono text-xs uppercase text-muted">{siteConfig.contact.location}</span>
                </div>
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
