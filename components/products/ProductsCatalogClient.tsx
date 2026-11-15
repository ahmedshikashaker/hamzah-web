"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ProductVisualViewport } from "@/components/products/ProductVisualViewport";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
import type { Locale } from "@/lib/i18n/config";
import {
  productCategoryTabs,
  productsSuite,
  type ProductFilterCategory,
  type ProductRecord,
} from "@/lib/products-data";

gsap.registerPlugin(ScrollTrigger);

interface ProductsCatalogClientProps {
  lang: Locale;
  labels: {
    partABadge: string;
    partATitle: string;
    partASubtitle: string;
    partBBadge: string;
    partBTitle: string;
    partBSubtitle: string;
    keyFeatures: string;
    quickJump: string;
  };
}

export function ProductsCatalogClient({ lang, labels }: ProductsCatalogClientProps) {
  const [activeCategory, setActiveCategory] = useState<ProductFilterCategory>("all");
  const [activeIndexId, setActiveIndexId] = useState<string>(productsSuite[0].id);
  const catalogRef = useRef<HTMLDivElement>(null);
  const isAr = lang === "ar";

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return productsSuite;
    return productsSuite.filter((p) => p.filterGroup === activeCategory);
  }, [activeCategory]);

  const enterpriseList = useMemo(
    () => filteredProducts.filter((p) => p.tier === "enterprise"),
    [filteredProducts],
  );

  const flagshipList = useMemo(
    () => filteredProducts.filter((p) => p.tier === "flagship"),
    [filteredProducts],
  );

  useEffect(() => {
    const elements = filteredProducts
      .map((p) => document.getElementById(p.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveIndexId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredProducts]);

  useEffect(() => {
    const root = catalogRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".product-dossier-row");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              once: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [activeCategory]);

  const jumpToProduct = (product: ProductRecord) => {
    const inFiltered = filteredProducts.some((p) => p.id === product.id);
    if (!inFiltered) {
      setActiveCategory("all");
      window.setTimeout(() => {
        document.getElementById(product.id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      document.getElementById(product.id)?.scrollIntoView({ behavior: "smooth" });
    }
    setActiveIndexId(product.id);
  };

  const getCtaHref = (product: ProductRecord, type: "internal" | "external" | "demo") => {
    if (type === "external" && product.liveUrl) return product.liveUrl;
    if (type === "internal") return `/${lang}/products/${product.id}`;
    return `/${lang}/products/${product.id}#book-demo`;
  };

  const renderDossierRow = (product: ProductRecord, rowIndex: number) => {
    const reverseColumns = rowIndex % 2 === 1;
    return (
      <article
        key={product.id}
        id={product.id}
        className="product-dossier-row grid border-b border-line bg-canvas lg:grid-cols-12"
      >
        {/* Specification Column (5 cols) */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:p-12 ${
            reverseColumns ? "lg:order-2 lg:border-s lg:border-line" : "lg:border-e lg:border-line"
          }`}
        >
          <div>
            {/* Index + Official Mark + Tier */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div className="flex items-center gap-3">
                <span className="border border-primary bg-primary px-2.5 py-1 font-mono text-xs font-bold text-on-primary tabular">
                  {product.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  {product.category[lang]}
                </span>
              </div>

              {product.liveUrl ? (
                <a
                  href={product.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-semibold text-ink transition-colors hover:border-primary"
                >
                  <span className="h-1.5 w-1.5 bg-emerald-500" />
                  <span dir="ltr">{product.liveDomain}</span>
                  <ArrowUpRight size={12} />
                </a>
              ) : (
                <span className="border border-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase text-muted">
                  {product.badgeLabel[lang]}
                </span>
              )}
            </div>

            {/* Product Identity */}
            <div className="mt-7 flex items-center gap-3.5">
              {product.logoSrc ? (
                <span className="relative h-10 w-10 shrink-0 overflow-hidden border border-line bg-white p-1">
                  <Image
                    src={product.logoSrc}
                    alt={`${product.title[lang]} logo`}
                    fill
                    unoptimized={product.logoSrc.endsWith(".svg")}
                    sizes="40px"
                    className="object-contain p-1"
                  />
                </span>
              ) : null}
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">
                {product.title[lang]}
              </h3>
            </div>

            <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
              {product.summary[lang]}
            </p>

            {/* 4-Row Architectural Specification Table */}
            <div className="mt-7">
              <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                {labels.keyFeatures}
              </h4>
              <ul className="mt-3 divide-y divide-line border border-line bg-surface">
                {product.features.map((feature, idx) => (
                  <li key={feature.en} className="flex items-start gap-3.5 px-4 py-3 text-sm text-ink-2">
                    <span className="mt-0.5 font-mono text-[11px] font-semibold text-accent-text tabular">
                      0{idx + 1}
                    </span>
                    <span className="font-medium text-ink">{feature[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Institutional CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <Button
              href={getCtaHref(product, product.primaryCta.type)}
              external={product.primaryCta.type === "external"}
              size="md"
              arrow
            >
              {product.primaryCta.label[lang]}
            </Button>

            <Button
              href={getCtaHref(product, product.secondaryCta.type)}
              external={product.secondaryCta.type === "external"}
              variant="outline"
              size="md"
            >
              {product.secondaryCta.label[lang]}
            </Button>

            {product.primaryCta.type === "external" && product.secondaryCta.type !== "internal" ? (
              <Button
                href={`/${lang}/products/${product.id}`}
                variant="ghost"
                size="sm"
                className="ms-auto"
              >
                {isAr ? "صفحة المنتج ←" : "Spec Sheet →"}
              </Button>
            ) : null}
          </div>
        </div>

        {/* Real Website / Photography Column (7 cols) */}
        <div
          className={`flex flex-col justify-center bg-canvas-2 p-6 sm:p-10 lg:col-span-7 lg:p-12 ${
            reverseColumns ? "lg:order-1" : ""
          }`}
        >
          <ProductVisualViewport
            product={product}
            lang={lang}
            priority={rowIndex < 2}
          />
        </div>
      </article>
    );
  };

  return (
    <div ref={catalogRef}>
      {/* Sticky Architectural Index & Category Bar */}
      <div className="sticky top-16 z-30 border-b border-line bg-canvas/95 backdrop-blur-md">
        <div className="shell">
          <div className="border-x border-line">
            {/* Row A: Category Filter Tabs */}
            <div className="flex flex-wrap items-center justify-between border-b border-line bg-canvas-2">
              <div
                role="tablist"
                aria-label={isAr ? "تصفية حسب القطاع" : "Filter by sector"}
                className="flex flex-wrap items-center"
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
                      onClick={() => setActiveCategory(tab.id)}
                      className={`flex items-center gap-2 border-e border-line px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-colors sm:px-5 ${
                        selected
                          ? "bg-primary text-on-primary"
                          : "text-muted hover:bg-surface hover:text-ink"
                      }`}
                    >
                      <span>{tab.label[lang]}</span>
                      <span className="font-mono text-[10px] opacity-75">[{tabCount}]</span>
                    </button>
                  );
                })}
              </div>

              <span className="hidden px-5 font-mono text-[11px] uppercase tracking-wider text-muted xl:inline-block">
                {labels.quickJump} · 01—10
              </span>
            </div>

            {/* Row B: Quick-Jump Index Strip (01–10) */}
            <div className="flex items-center overflow-x-auto bg-canvas">
              {productsSuite.map((prod) => {
                const isActive = activeIndexId === prod.id;
                const dimmed =
                  activeCategory !== "all" && prod.filterGroup !== activeCategory;
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => jumpToProduct(prod)}
                    className={`group flex shrink-0 items-center gap-2 border-e border-line px-3.5 py-2.5 text-xs transition-colors ${
                      isActive
                        ? "bg-primary font-semibold text-on-primary"
                        : dimmed
                          ? "text-muted/40 hover:text-ink"
                          : "text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold tabular">{prod.index}</span>
                    <span className="hidden sm:inline">{prod.title[lang].split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Architectural Dossier Container */}
      <div className="shell">
        <div className="relative border-x border-line bg-canvas">
          {/* PART A: Core Enterprise Products (01–04) */}
          {enterpriseList.length > 0 ? (
            <section aria-labelledby="part-a-heading">
              <div className="relative border-b border-line bg-surface p-6 sm:p-10 lg:p-14">
                <GridCrosshair position="bottom-left" />
                <GridCrosshair position="bottom-right" />
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <span className="eyebrow inline-flex items-center gap-2 text-muted">
                      <span className="h-1.5 w-1.5 bg-gold-400" />
                      <span className="font-semibold text-accent-text">PART A · 01—04</span>
                      <span>/</span>
                      <span>{labels.partABadge}</span>
                    </span>
                    <h2 id="part-a-heading" className="display-2 mt-4 text-ink">
                      {labels.partATitle}
                    </h2>
                  </div>
                  <p className="text-[0.98rem] leading-relaxed text-muted lg:col-span-5">
                    {labels.partASubtitle}
                  </p>
                </div>
              </div>

              <div>
                {enterpriseList.map((product, idx) => renderDossierRow(product, idx))}
              </div>
            </section>
          ) : null}

          {/* PART B: 6 Live Flagship Ventures (05–10) */}
          {flagshipList.length > 0 ? (
            <section aria-labelledby="part-b-heading">
              <div className="relative border-b border-line bg-surface p-6 sm:p-10 lg:p-14">
                <GridCrosshair position="bottom-left" />
                <GridCrosshair position="bottom-right" />
                <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <span className="eyebrow inline-flex items-center gap-2 text-muted">
                      <span className="h-1.5 w-1.5 bg-emerald-500" />
                      <span className="font-semibold text-accent-text">PART B · 05—10</span>
                      <span>/</span>
                      <span>{labels.partBBadge}</span>
                    </span>
                    <h2 id="part-b-heading" className="display-2 mt-4 text-ink">
                      {labels.partBTitle}
                    </h2>
                  </div>
                  <p className="text-[0.98rem] leading-relaxed text-muted lg:col-span-5">
                    {labels.partBSubtitle}
                  </p>
                </div>
              </div>

              <div>
                {flagshipList.map((product, idx) => renderDossierRow(product, idx))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
