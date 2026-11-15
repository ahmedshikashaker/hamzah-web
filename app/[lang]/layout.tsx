import type { Metadata, Viewport } from "next";
import "../globals.css";
import { DayController } from "@/components/day/DayController";
import { FilmProvider } from "@/components/film/FilmProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RouteCurtain } from "@/components/layout/RouteCurtain";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { fontVariables } from "@/lib/fonts";
import { getDirection, locales, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { products, shortName } from "@/lib/products";
import { organizationJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Only /en and /ar exist. Without this, any one-segment URL the proxy skips
// (paths containing a dot, e.g. /ads.txt or /wp-login.php) would render the
// English homepage with HTTP 200 and create duplicate pages.
export const dynamicParams = false;

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { meta } = getMessages(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: `${siteConfig.name} — ${meta.homeTitle}`, template: `%s | ${siteConfig.name}` },
    description: meta.homeDescription,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
  };
}

export const viewport: Viewport = {
  themeColor: "#1a1021",
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: LayoutProps) {
  const locale = resolveLocale((await params).lang);
  const dir = getDirection(locale);
  const messages = getMessages(locale);
  const chapterNames = Object.fromEntries(
    products.map((product) => [product.id, shortName(product, locale)]),
  );

  return (
    <html lang={locale} dir={dir} className={fontVariables}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <LocaleProvider locale={locale} dir={dir}>
          <MotionProvider>
            <SmoothScrollProvider>
              <FilmProvider lang={locale} copy={messages.film} chapterNames={chapterNames}>
                <a href="#main" className="skip-link">
                  {messages.nav.skip}
                </a>
                <Header lang={locale} copy={messages.nav} />
                <main id="main" tabIndex={-1} className="outline-none">
                  {children}
                </main>
                <Footer lang={locale} messages={messages} />
                <DayController />
                <RouteCurtain />
              </FilmProvider>
            </SmoothScrollProvider>
          </MotionProvider>
        </LocaleProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
