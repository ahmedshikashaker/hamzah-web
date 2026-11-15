import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

const paths = ["", "/services", "/products", "/careers", ...products.map((product) => `/products/${product.id}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path.startsWith("/products/") ? 0.6 : 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((alt) => [alt, `${siteConfig.url}/${alt}${path}`])),
      },
    })),
  );
}
