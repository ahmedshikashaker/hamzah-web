"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { ProductRecord } from "@/lib/products-data";

interface ProductVisualViewportProps {
  product: ProductRecord;
  lang: Locale;
  priority?: boolean;
}

/**
 * Institutional architectural viewport framing authentic imagery & brand marks
 * fetched directly from each live product website. Strictly zero gradients.
 */
export function ProductVisualViewport({
  product,
  lang,
  priority = false,
}: ProductVisualViewportProps) {
  const [viewIndex, setViewIndex] = useState<0 | 1>(0);
  const isAr = lang === "ar";
  const hasSecondary = Boolean(product.secondaryImageSrc);
  const activeSrc =
    viewIndex === 1 && product.secondaryImageSrc
      ? product.secondaryImageSrc
      : product.imageSrc;

  const domainDisplay = product.liveDomain ?? `hamzahllc.com/products/${product.id}`;

  return (
    <div className="flex flex-col border border-line bg-surface">
      {/* Top Architectural Browser / Telemetry Frame */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-canvas-2 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 border border-line-strong bg-surface" />
            <span className="h-2 w-2 border border-line-strong bg-surface" />
            <span className="h-2 w-2 border border-line-strong bg-surface" />
          </div>

          <div className="flex min-w-0 items-center gap-2 border border-line bg-surface px-2.5 py-1">
            {product.liveUrl ? (
              <span className="h-1.5 w-1.5 shrink-0 bg-emerald-500" />
            ) : (
              <span className="h-1.5 w-1.5 shrink-0 bg-gold-400" />
            )}
            <span dir="ltr" className="truncate font-mono text-[11px] text-ink-2">
              {domainDisplay}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {hasSecondary ? (
            <div className="inline-flex border border-line bg-surface p-0.5 font-mono text-[10px] uppercase">
              <button
                type="button"
                onClick={() => setViewIndex(0)}
                className={`px-2 py-0.5 transition-colors ${
                  viewIndex === 0 ? "bg-primary text-on-primary font-semibold" : "text-muted hover:text-ink"
                }`}
              >
                {isAr ? "عرض 01" : "VIEW 01"}
              </button>
              <button
                type="button"
                onClick={() => setViewIndex(1)}
                className={`px-2 py-0.5 transition-colors ${
                  viewIndex === 1 ? "bg-primary text-on-primary font-semibold" : "text-muted hover:text-ink"
                }`}
              >
                {isAr ? "عرض 02" : "VIEW 02"}
              </button>
            </div>
          ) : null}

          {product.liveUrl ? (
            <a
              href={product.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 border border-line bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-ink transition-colors hover:border-primary hover:bg-primary hover:text-on-primary"
            >
              <span>{isAr ? "فتح الموقع" : "LIVE"}</span>
              <ArrowUpRight size={11} />
            </a>
          ) : null}
        </div>
      </div>

      {/* Main High-Resolution Real Product Image Canvas */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#120c19]">
        <Image
          key={activeSrc}
          src={activeSrc}
          alt={product.imageAlt[lang]}
          fill
          priority={priority}
          unoptimized={activeSrc.endsWith(".svg")}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.015]"
        />

        {/* Official Product Logo Corner Stamp (Solid Aubergine Frame — Zero Gradient) */}
        {product.logoSrc ? (
          <div className="absolute bottom-3 start-3 z-10 flex items-center gap-2.5 border border-[#3b2852] bg-[#150d1e]/95 px-3 py-2 text-white">
            <div className="relative h-6 w-6 shrink-0 overflow-hidden bg-white p-0.5">
              <Image
                src={product.logoSrc}
                alt={`${product.title[lang]} logo`}
                fill
                unoptimized={product.logoSrc.endsWith(".svg")}
                sizes="24px"
                className="object-contain p-0.5"
              />
            </div>
            <div className="leading-none">
              <span className="block text-xs font-bold tracking-tight text-white">
                {product.title[lang]}
              </span>
              {product.liveDomain ? (
                <span dir="ltr" className="mt-0.5 block font-mono text-[10px] text-[#c8b8da]">
                  {product.liveDomain}
                </span>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      {/* Bottom Institutional Specification Bar */}
      <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-canvas-2 font-mono text-[11px]">
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="text-muted uppercase">{product.highlights.metricLabel[lang]}</span>
          <span className="font-bold text-ink tabular">{product.highlights.metric}</span>
        </div>
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="text-muted uppercase">{isAr ? "البنية" : "STACK"}</span>
          <span className="truncate ps-2 font-medium text-ink">{product.highlights.platformTag[lang]}</span>
        </div>
      </div>
    </div>
  );
}
