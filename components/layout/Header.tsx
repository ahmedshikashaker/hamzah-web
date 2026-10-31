"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import Logo from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/motion";
import { siteConfig } from "@/lib/site";

interface HeaderProps {
  lang: Locale;
  navigation: Messages["navigation"];
  common: Messages["common"];
}

export function Header({ lang, navigation, common }: HeaderProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const reduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // The menu is "open for this path": navigating anywhere closes it without an effect.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    if (latest < 160) setHidden(false);
    else if (latest > previous + 6) setHidden(true);
    else if (latest < previous - 6) setHidden(false);
  });

  const items = [
    { href: "/", label: navigation.home },
    { href: "/products", label: navigation.products },
    { href: "/services", label: navigation.services },
    { href: "/careers", label: navigation.careers },
  ];

  const localPath = pathname.replace(new RegExp(`^/${lang}`), "") || "/";
  const isActive = (href: string) => (href === "/" ? localPath === "/" : localPath.startsWith(href));
  const hrefFor = (href: string) => `/${lang}${href === "/" ? "" : href}`;
  const contactHref = `/${lang}#contact`;

  const closeMenu = (restoreFocus = false) => {
    setMenuPath(null);
    if (restoreFocus) menuButtonRef.current?.focus();
  };

  // While the menu is open: lock scroll, make the page behind inert, close on Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const behind = [document.getElementById("main"), document.querySelector("body > footer, footer")];
    root.style.overflow = "hidden";
    behind.forEach((node) => node?.setAttribute("inert", ""));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = "";
      behind.forEach((node) => node?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const condensed = scrolled && !menuOpen;
  const tone = menuOpen ? "inverse" : "default";

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        initial={false}
        animate={{ y: hidden && !menuOpen ? "-115%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      >
        <div
          className={`mx-auto transition-[max-width,padding] duration-500 ease-[var(--ease-out-expo)] ${
            condensed ? "max-w-[1248px] px-3 pt-3" : "max-w-[1280px] px-0 pt-0"
          }`}
        >
          <div
            className={`relative flex items-center justify-between gap-3 border transition-[height,background-color,border-color,box-shadow,padding,border-radius] duration-500 ease-[var(--ease-out-expo)] ${
              condensed
                ? "h-16 rounded-2xl border-line bg-canvas/80 px-3 shadow-soft backdrop-blur-xl backdrop-saturate-150 sm:px-4"
                : "h-20 rounded-none border-transparent bg-transparent px-[clamp(1.25rem,4vw,2.5rem)]"
            }`}
          >
            <Link
              href={`/${lang}`}
              className="group flex items-center gap-3 rounded-xl"
              onClick={() => closeMenu()}
            >
              <Logo className="h-9 w-9 rounded-[10px] ring-1 ring-black/5 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-105 dark:ring-white/10" />
              <span
                className={`whitespace-nowrap font-[family-name:var(--font-jakarta)] text-[1.05rem] font-bold tracking-[-0.02em] transition-colors ${
                  menuOpen ? "text-white" : "text-ink"
                }`}
              >
                {siteConfig.name}
              </span>
            </Link>

            <nav aria-label={common.mainNavigation} className="absolute start-1/2 hidden -translate-x-1/2 lg:block rtl:translate-x-1/2">
              <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
                {items.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={hrefFor(item.href)}
                        aria-current={active ? "page" : undefined}
                        onMouseEnter={() => setHovered(item.href)}
                        onFocus={() => setHovered(item.href)}
                        onBlur={() => setHovered(null)}
                        className={`relative flex h-10 items-center rounded-full px-4 text-[0.92rem] font-medium transition-colors duration-300 ${
                          active ? "text-ink" : "text-muted hover:text-ink"
                        }`}
                      >
                        {hovered === item.href ? (
                          <m.span
                            layoutId="nav-hover"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-full bg-ink/[0.06] dark:bg-white/[0.07]"
                          />
                        ) : null}
                        <span className="relative">{item.label}</span>
                        {active ? (
                          <m.span
                            layoutId="nav-active"
                            transition={SPRING_SNAPPY}
                            className="absolute bottom-1 start-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-400 rtl:translate-x-1/2"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              {/* Wrapper owns the breakpoint: the children set their own display. */}
              <div className="hidden items-center gap-2 sm:flex">
                <LanguageSwitch
                  lang={lang}
                  label={common.language}
                  layoutId="lang-thumb-header"
                  tone={tone}
                  onNavigate={() => closeMenu()}
                />
              </div>
              <ThemeToggle labels={common} tone={tone} />
              <div className="hidden sm:flex">
                <Button href={contactHref} size="sm" className="h-10 px-5" arrow>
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
                className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                  menuOpen ? "border-white/20 text-white" : "border-line text-ink hover:bg-surface"
                }`}
              >
                <span className="relative block h-3 w-[18px]" aria-hidden="true">
                  <m.span
                    className="absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current"
                    animate={menuOpen ? { y: 5.25, rotate: 45 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  />
                  <m.span
                    className="absolute inset-x-0 bottom-0 h-[1.5px] rounded-full bg-current"
                    animate={menuOpen ? { y: -5.25, rotate: -45 } : { y: 0, rotate: 0 }}
                    transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  />
                </span>
              </button>
            </div>

            <m.span
              aria-hidden="true"
              style={{ scaleX: scrollYProgress }}
              className={`pointer-events-none absolute inset-x-5 -bottom-px h-px origin-left bg-gradient-to-r from-gold-400 via-gold-300 to-lavender-400 transition-opacity duration-500 rtl:origin-right ${
                condensed ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {menuOpen ? (
          <MobileMenu
            key="mobile-menu"
            lang={lang}
            items={items}
            isActive={isActive}
            hrefFor={hrefFor}
            contactHref={contactHref}
            navigation={navigation}
            common={common}
            reduceMotion={!!reduceMotion}
            onClose={() => closeMenu()}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

interface MobileMenuProps {
  lang: Locale;
  items: { href: string; label: string }[];
  isActive: (href: string) => boolean;
  hrefFor: (href: string) => string;
  contactHref: string;
  navigation: Messages["navigation"];
  common: Messages["common"];
  reduceMotion: boolean;
  onClose: () => void;
}

function MobileMenu({ lang, items, isActive, hrefFor, contactHref, navigation, common, reduceMotion, onClose }: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const origin = lang === "ar" ? "44px 40px" : "calc(100% - 44px) 40px";

  useEffect(() => {
    const id = window.setTimeout(() => firstLinkRef.current?.focus(), 120);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <m.div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={common.menu}
      className="bg-band noise fixed inset-0 z-40 flex flex-col overflow-y-auto text-white lg:hidden"
      initial={reduceMotion ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})` }}
      animate={reduceMotion ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
      exit={reduceMotion ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})` }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
    >
      <div aria-hidden="true" className="grid-lines-light mask-radial pointer-events-none absolute inset-0 opacity-60" />
      <div className="shell relative flex min-h-full flex-1 flex-col pb-10 pt-28">
        <nav aria-label={common.mainNavigation}>
          <ul className="space-y-1">
            {items.map((item, i) => {
              const active = isActive(item.href);
              return (
                <m.li
                  key={item.href}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
                  transition={{ delay: 0.18 + i * 0.06, duration: 0.7, ease: EASE_OUT_EXPO }}
                >
                  <Link
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={hrefFor(item.href)}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-baseline gap-5 rounded-xl py-2.5"
                  >
                    <span className="eyebrow tabular text-gold-300/70">0{i + 1}</span>
                    <span
                      className={`text-[clamp(2.25rem,9vw,3.25rem)] font-extrabold leading-none tracking-[-0.04em] transition-colors duration-300 ${
                        active ? "text-gold-300" : "text-white group-hover:text-gold-200"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </m.li>
              );
            })}
          </ul>
        </nav>

        <m.div
          className="mt-auto space-y-8 pt-12"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ delay: 0.42, duration: 0.7, ease: EASE_OUT_EXPO }}
        >
          <Button href={contactHref} variant="gold" size="lg" className="w-full" arrow onClick={onClose}>
            {navigation.hireTalent}
          </Button>
          <div className="grid gap-3 text-sm text-white/75 sm:grid-cols-2">
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 rounded-xl py-1 hover:text-white">
              <MailIcon size={16} className="text-gold-300" />
              {siteConfig.contact.email}
            </a>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 rounded-xl py-1 hover:text-white"
            >
              <PhoneIcon size={16} className="text-gold-300" />
              <span dir="ltr">{siteConfig.contact.phone}</span>
            </a>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-6">
            <LanguageSwitch lang={lang} label={common.language} layoutId="lang-thumb-menu" tone="inverse" onNavigate={onClose} />
            <span className="eyebrow text-white/40">{siteConfig.contact.location}</span>
          </div>
        </m.div>
      </div>
    </m.div>
  );
}
