import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { fontVariables } from "@/lib/fonts";
import { getDirection, locales, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { organizationJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

interface LayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const messages = getMessages(locale);
  const defaultTitle =
    locale === "ar"
      ? `${siteConfig.name} — منصات جاهزة للإطلاق وأفضل المواهب التقنية حول العالم`
      : "Hamzah LLC — Elite Global Remote Talent & Ready-to-Launch Software Platforms";
  const description = locale === "ar" ? messages.hero.subheadline : messages.hero.subheadline;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: defaultTitle, template: `%s | ${siteConfig.name}` },
    description,
    applicationName: siteConfig.name,
    keywords: [
      "Hamzah LLC",
      "remote talent",
      "staff augmentation",
      "software house",
      "venture studio",
      "HRMS",
      "SARJ",
      "ZaCircle",
      "Bambini",
      "Wasal",
      "PetLife",
      "King Wash KW",
      "Loyalty Cards",
      "Hamzah CRM",
      "LMS",
    ],
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#120c19" },
  ],
  colorScheme: "dark light",
};

// Defaults to Institutional Aubergine Dark Mode (#120c19) unless user explicitly toggled Warm Ivory Light Mode.
const themeScript = `(function(){try{var d=document.documentElement,s=localStorage.getItem('theme'),k=s?s==='dark':true;d.classList.toggle('dark',k);d.style.colorScheme=k?'dark':'light'}catch(e){d.classList.add('dark')}})();`;

export default async function RootLayout({ children, params }: LayoutProps) {
  const locale = resolveLocale((await params).lang);
  const dir = getDirection(locale);
  const messages = getMessages(locale);

  return (
    <html lang={locale} dir={dir} className={`${fontVariables} dark`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">
        <LocaleProvider locale={locale} dir={dir}>
          <MotionProvider>
            <SmoothScrollProvider>
              <a href="#main" className="skip-link">
                {messages.common.skipToContent}
              </a>
              <Header lang={locale} navigation={messages.navigation} common={messages.common} />
              <main id="main" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer lang={locale} />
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
