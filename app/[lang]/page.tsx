import type { Metadata } from "next";
import { Ground, GROUNDS } from "@/components/day/Ground";
import { Capabilities } from "@/components/home/Capabilities";
import { Contact } from "@/components/home/Contact";
import { Hero } from "@/components/home/Hero";
import { Night } from "@/components/home/Night";
import { Prologue } from "@/components/home/Prologue";
import { SceneSplit, SceneWide } from "@/components/home/Scenes";
import { Workday } from "@/components/home/Workday";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";
import { getProduct, type Product } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { meta } = getMessages(locale);
  return pageMetadata({ lang: locale, path: "", title: meta.homeTitle, description: meta.homeDescription });
}

const product = (id: string) => getProduct(id) as Product;

/**
 * The home page is one day, in order. Dawn film, a prologue, the ten product
 * moments from the school run to the evening walk, the night shift in other
 * time zones, the services, and the next morning's brief.
 */
export default async function HomePage({ params }: PageProps) {
  const lang = resolveLocale((await params).lang);
  const messages = getMessages(lang);
  const scene = { lang, copy: messages.day };

  return (
    <>
      <Hero lang={lang} copy={messages.hero} film={messages.film} />
      <Prologue lang={lang} copy={messages.prologue} />

      <SceneWide product={product("wasal")} {...scene} />
      <SceneSplit product={product("bambini")} media="end" shape="tall" {...scene} />

      <Ground color={GROUNDS.paper} tone="light" className="pt-[clamp(4.5rem,11vh,8.5rem)]">
        <Workday items={["hrms", "crm", "zacircle", "sarj"].map(product)} lang={lang} copy={messages.day} />
      </Ground>

      <SceneSplit product={product("loyalty-cards")} media="start" shape="small" {...scene} />
      <SceneSplit product={product("lms")} media="end" shape="landscape" {...scene} />
      <SceneWide product={product("kingwash")} {...scene} />
      <SceneSplit product={product("petlife")} media="start" shape="landscape" {...scene} />

      <Night lang={lang} messages={messages} />
      <Capabilities lang={lang} messages={messages} />
      <Contact lang={lang} copy={messages.contact} />
    </>
  );
}
