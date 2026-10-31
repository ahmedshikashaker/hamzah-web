import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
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
    locale === "ar" ? `${siteConfig.name} - ${messages.hero.headlineAccent}` : "Hamzah LLC - Hire Remote Tech Talent";
  const description = locale === "ar" ? messages.footer.tagline : siteConfig.description;

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: defaultTitle, template: `%s | ${siteConfig.name}` },
    description,
    applicationName: siteConfig.name,
    keywords: [
      "remote talent",
      "tech hiring",
      "staff augmentation",
      "software development",
      "UI/UX design",
      "cloud and DevOps",
      "remote developers",
      "hire developers",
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
  colorScheme: "light dark",
};

// Runs before first paint so the stored/OS theme never flashes.
const themeScript = `(function(){try{var d=document.documentElement,s=localStorage.getItem('theme'),k=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;d.classList.toggle('dark',k);d.style.colorScheme=k?'dark':'light'}catch(e){}})();`;

export default async function RootLayout({ children, params }: LayoutProps) {
  const locale = resolveLocale((await params).lang);
  const dir = getDirection(locale);
  const messages = getMessages(locale);

  return (
    // Font variables live on <html>: the @theme font stacks are declared on :root
    // and can only resolve next/font's variables if they are defined there too.
    <html lang={locale} dir={dir} className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased">
        <LocaleProvider locale={locale} dir={dir}>
          <MotionProvider>
            <a href="#main" className="skip-link">
              {messages.common.skipToContent}
            </a>
            <Header lang={locale} navigation={messages.navigation} common={messages.common} />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer lang={locale} />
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
