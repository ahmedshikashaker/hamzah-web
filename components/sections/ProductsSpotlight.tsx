"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ProductVisualViewport } from "@/components/products/ProductVisualViewport";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Locale } from "@/lib/i18n/config";
import {
  productCategoryTabs,
  productsSuite,
  type ProductFilterCategory,
  type ProductRecord,
} from "@/lib/products-data";

interface ProductsSpotlightProps {
  lang: Locale;
  copy: {
    badge: string;
    title: string;
    subtitle: string;
    viewAll: string;
    keyFeatures: string;
  };
}

export function ProductsSpotlight({ lang, copy }: ProductsSpotlightProps) {
  const [activeCategory, setActiveCategory] = useState<ProductFilterCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(productsSuite[4].id); // Default spotlight on Bambini live venture or user choice
  const isAr = lang === "ar";

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return productsSuite;
    return productsSuite.filter((p) => p.filterGroup === activeCategory);
  }, [activeCategory]);

  const activeProduct: ProductRecord = useMemo(() => {
    return (
      filteredProducts.find((p) => p.id === selectedId) ??
      filteredProducts[0] ??
      productsSuite[0]
    );
  }, [filteredProducts, selectedId]);

  const getCtaHref = (product: ProductRecord, type: "internal" | "external" | "demo") => {
    if (type === "external" && product.liveUrl) return product.liveUrl;
    if (type === "internal") return `/${lang}/products/${product.id}`;
    return `/${lang}/products/${product.id}#book-demo`;
  };

  return (
    <section id="products-spotlight" aria-labelledby="products-spotlight-title">
      <div className="shell">
        <div className="relative border-x border-b border-line bg-canvas">
          <GridCrosshair position="bottom-left" />
          <GridCrosshair position="bottom-right" />

          {/* Section Header Cell */}
          <div className="border-b border-line p-6 sm:p-10 lg:p-14">
            <SectionHeading
              index="02"
              eyebrow={copy.badge}
              title={copy.title}
              lead={copy.subtitle}
              titleId="products-spotlight-title"
              aside={
                <Button href={`/${lang}/products`} variant="outline" arrow>
                  {copy.viewAll}
                </Button>
              }
            />
          </div>

          {/* Architectural Category Filter Bar */}
          <div
            role="tablist"
            aria-label={isAr ? "تصنيفات المنصات" : "Platform Categories"}
            className="flex flex-wrap items-center border-b border-line bg-canvas-2"
          >
            {productCategoryTabs.map((tab) => {
              const selected = activeCategory === tab.id;
              const tabCount =
                tab.id === "all"
                  ? productsSuite.length
                  : productsSuite.filter((p) => p.filterGroup === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    const nextList =
                      tab.id === "all"
                        ? productsSuite
                        : productsSuite.filter((p) => p.filterGroup === tab.id);
                    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`flex items-center gap-2.5 border-e border-line px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    selected
                      ? "bg-primary text-on-primary"
                      : "text-muted hover:bg-surface hover:text-ink"
                  }`}
                >
                  <span>{tab.label[lang]}</span>
                  <span
                    className={`px-1.5 py-0.5 font-mono text-[10px] ${
                      selected ? "bg-on-primary/15 text-on-primary" : "border border-line text-muted"
                    }`}
                  >
                    {String(tabCount).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 12-Column Interactive Swiss Product Ledger + Real Visual Viewport */}
          <div className="grid lg:grid-cols-12">
            {/* Left 5 Columns: 01–10 Interactive Ledger List */}
            <div className="divide-y divide-line border-b border-line lg:col-span-5 lg:border-b-0 lg:border-e">
              {filteredProducts.map((product) => {
                const active = product.id === activeProduct.id;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedId(product.id)}
                    className={`group relative flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors sm:px-7 ${
                      active ? "bg-surface text-ink" : "bg-canvas text-muted hover:bg-surface/60 hover:text-ink"
                    }`}
                  >
                    {/* Solid Left Architectural Selection Rule */}
                    {active ? (
                      <span aria-hidden="true" className="absolute inset-y-0 start-0 w-[3px] bg-primary" />
                    ) : null}

                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold tabular ${
                          active ? "text-accent-text" : "text-muted"
                        }`}
                      >
                        {product.index}
                      </span>

                      {product.logoSrc ? (
                        <span className="relative h-6 w-6 shrink-0 overflow-hidden border border-line bg-white p-0.5">
                          <Image
                            src={product.logoSrc}
                            alt=""
                            fill
                            unoptimized={product.logoSrc.endsWith(".svg")}
                            sizes="24px"
                            className="object-contain p-0.5"
                          />
                        </span>
                      ) : (
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-line bg-canvas-2 font-mono text-[10px] font-bold text-ink">
                          {product.title.en.slice(0, 2).toUpperCase()}
                        </span>
                      )}

                      <div className="min-w-0">
                        <span className="block truncate text-sm font-bold tracking-[-0.01em] text-ink">
                          {product.title[lang]}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {product.category[lang]}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {product.liveUrl ? (
                        <span className="inline-flex items-center gap-1 border border-line bg-canvas-2 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-ink">
                          <span className="h-1.5 w-1.5 bg-emerald-500" />
                          {isAr ? "حي" : "LIVE"}
                        </span>
                      ) : (
                        <span className="border border-line px-2 py-0.5 font-mono text-[10px] uppercase text-muted">
                          {isAr ? "مؤسسي" : "SUITE"}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Columns: Active Product Dossier & Real Site Visual */}
            <div className="flex flex-col justify-between bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                {/* Header Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
                  <div className="flex items-center gap-3">
                    <span className="border border-primary bg-primary px-2.5 py-1 font-mono text-xs font-bold text-on-primary">
                      {activeProduct.index} / 10
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-muted">
                      {activeProduct.badgeLabel[lang]}
                    </span>
                  </div>

                  {activeProduct.liveUrl ? (
                    <a
                      href={activeProduct.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent-text underline-offset-4 hover:underline"
                    >
                      <span dir="ltr">{activeProduct.liveDomain}</span>
                      <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                </div>

                {/* Real Website / Product Photography Viewport */}
                <ProductVisualViewport
                  key={activeProduct.id}
                  product={activeProduct}
                  lang={lang}
                />

                {/* Title & Summary */}
                <div className="mt-7">
                  <h3 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
                    {activeProduct.title[lang]}
                  </h3>
                  <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">
                    {activeProduct.summary[lang]}
                  </p>
                </div>

                {/* 4-Cell Capability Matrix */}
                <div className="mt-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {copy.keyFeatures}
                  </p>
                  <ul className="mt-3 grid gap-px border border-line bg-line sm:grid-cols-2">
                    {activeProduct.features.map((feat, idx) => (
                      <li
                        key={feat.en}
                        className="flex items-start gap-2.5 bg-canvas p-3.5 text-xs font-medium text-ink-2 sm:text-sm"
                      >
                        <span className="font-mono text-[10px] font-semibold text-accent-text tabular">
                          0{idx + 1}
                        </span>
                        <span>{feat[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <Button
                  href={getCtaHref(activeProduct, activeProduct.primaryCta.type)}
                  external={activeProduct.primaryCta.type === "external"}
                  size="md"
                  arrow
                >
                  {activeProduct.primaryCta.label[lang]}
                </Button>
                <Button
                  href={getCtaHref(activeProduct, activeProduct.secondaryCta.type)}
                  external={activeProduct.secondaryCta.type === "external"}
                  variant="outline"
                  size="md"
                >
                  {activeProduct.secondaryCta.label[lang]}
                </Button>
                {activeProduct.primaryCta.type === "external" ? (
                  <Button
                    href={`/${lang}/products/${activeProduct.id}`}
                    variant="ghost"
                    size="sm"
                    className="ms-auto"
                  >
                    {isAr ? "المواصفات الكاملة ←" : "Technical Spec →"}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
