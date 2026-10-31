import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { Locale, locales } from "@/lib/i18n/config";

const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ar: "ar_AR",
};

interface PageMetadataInput {
  lang: Locale;
  /** Path after the locale prefix, e.g. "" for home or "/services". */
  path: string;
  /** Page title without the brand suffix. */
  title?: string;
  description?: string;
}

/**
 * Per-page metadata with canonical + hreflang alternates for every locale.
 * The full "<title> | Hamzah LLC" is written explicitly: the locale layout is
 * the root layout, and a layout's title.template never applies to the page in
 * its own segment (the homepage).
 *
 * Open Graph objects merge shallowly, so a child page's `openGraph` would drop
 * the image that `[lang]/opengraph-image.tsx` contributes at the layout level;
 * inner pages therefore point at that image explicitly.
 */
export function pageMetadata({ lang, path, title, description }: PageMetadataInput): Metadata {
  const languages = Object.fromEntries(locales.map((locale) => [locale, `/${locale}${path}`]));
  const fullTitle = title ? `${title} | ${siteConfig.name}` : undefined;
  const images =
    path === ""
      ? undefined // the file convention already attaches it to the home segment
      : [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: `${siteConfig.name} — ${title ?? ""}`.trim() }];

  return {
    ...(fullTitle ? { title: { absolute: fullTitle } } : {}),
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { ...languages, "x-default": `/en${path}` },
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: ogLocale[lang],
      url: `${siteConfig.url}/${lang}${path}`,
      ...(fullTitle ? { title: fullTitle } : {}),
      ...(description ? { description } : {}),
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(fullTitle ? { title: fullTitle } : {}),
      ...(description ? { description } : {}),
      ...(images ? { images } : {}),
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.svg`,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone.replace(/\s+/g, ""),
    address: {
      "@type": "PostalAddress",
      addressRegion: "WY",
      addressCountry: "US",
    },
    sameAs: [siteConfig.social.linkedin, siteConfig.social.behance],
  };
}
