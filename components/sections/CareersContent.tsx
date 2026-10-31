"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { BrandMark } from "@/components/brand/BrandMark";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { ArrowUpRightIcon, BriefcaseIcon, Icon, SearchIcon } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/SectionHeading";
import type { OpenPosition } from "@/lib/content";
import type { Messages } from "@/lib/i18n/messages";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface Benefit {
  title: string;
  description: string;
  icon: string;
}

interface CareersContentProps {
  positions: OpenPosition[];
  benefits: Benefit[];
  copy: Messages["careersContent"];
  resumeHref: string;
}

export function CareersContent({ positions, benefits, copy, resumeHref }: CareersContentProps) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const filtered = needle
    ? positions.filter((position) =>
        [position.title, position.department, position.location, position.type].join(" ").toLowerCase().includes(needle),
      )
    : positions;

  return (
    <>
      <section aria-labelledby="openings-title" className="pb-20 lg:pb-28">
        <div className="shell">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal distance={12}>
                <Eyebrow>{copy.openPositionsBadge}</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 id="openings-title" className="display-2 mt-5 text-ink">
                  {copy.currentOpenings}
                  {positions.length > 0 ? (
                    <span className="ms-3 align-top font-mono text-base font-medium text-muted">({positions.length})</span>
                  ) : null}
                </h2>
              </Reveal>
            </div>

            {positions.length > 0 ? (
              <Reveal delay={0.1} className="w-full max-w-md">
                <label className="relative block">
                  <span className="sr-only">{copy.searchPlaceholder}</span>
                  <SearchIcon size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={copy.searchPlaceholder}
                    className="h-12 w-full rounded-full border border-line bg-surface ps-11 pe-5 text-[0.95rem] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15"
                  />
                </label>
              </Reveal>
            ) : null}
          </div>

          <div className="mt-12">
            {positions.length === 0 ? (
              <Reveal distance={32}>
                <div className="relative overflow-hidden rounded-[32px] border border-line bg-surface px-7 py-14 shadow-soft sm:px-14 sm:py-16">
                  <BrandMark
                    variant="outline"
                    strokeWidth={1}
                    className="pointer-events-none absolute -bottom-16 -end-10 w-[380px] max-w-none text-plum-700/[0.08] dark:text-white/[0.06] rtl:-scale-x-100"
                  />
                  <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-5">
                      <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-plum-700/[0.07] text-accent-text dark:bg-white/[0.06]">
                        <BriefcaseIcon size={26} />
                      </span>
                      <div>
                        <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink">{copy.noOpenPositions}</h3>
                        <p className="mt-2 max-w-md text-muted">{copy.noOpenPositionsMsg}</p>
                      </div>
                    </div>
                    <Button href={resumeHref} size="lg" arrow className="self-start md:self-auto">
                      {copy.sendResume}
                    </Button>
                  </div>
                </div>
              </Reveal>
            ) : (
              <ul className="border-t border-line">
                <AnimatePresence initial={false}>
                  {filtered.map((position) => (
                    <m.li
                      key={position.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="border-b border-line"
                    >
                      <a href={position.applyHref} className="group grid gap-3 py-6 sm:grid-cols-12 sm:items-center">
                        <span className="text-lg font-semibold text-ink transition-colors group-hover:text-accent-text sm:col-span-5">
                          {position.title}
                        </span>
                        <span className="text-sm text-muted sm:col-span-3">{position.department}</span>
                        <span className="text-sm text-muted sm:col-span-3">
                          {position.location} · {position.type}
                        </span>
                        <ArrowUpRightIcon size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:col-span-1 sm:justify-self-end rtl:-scale-x-100" />
                      </a>
                    </m.li>
                  ))}
                </AnimatePresence>
                {filtered.length === 0 ? <li className="py-10 text-center text-muted">{copy.noResults}</li> : null}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-join-title" className="relative bg-canvas-2 py-24 lg:py-32">
        <div className="shell">
          <div className="max-w-3xl">
            <Reveal distance={12}>
              <Eyebrow>{copy.whyJoinBadge}</Eyebrow>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 id="why-join-title" className="display-2 mt-5 text-ink">
                {copy.whyJoinTitle}
              </h2>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid gap-px overflow-hidden rounded-[32px] border border-line bg-line sm:grid-cols-2" stagger={0.08}>
            {benefits.map((benefit, i) => (
              <StaggerItem key={benefit.title} className="group relative bg-surface p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-700/[0.07] text-accent-text transition-colors duration-500 group-hover:bg-primary group-hover:text-on-primary dark:bg-white/[0.06]">
                    <Icon name={benefit.icon} size={24} />
                  </span>
                  <span className="font-mono text-sm text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-10 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">{benefit.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{benefit.description}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
