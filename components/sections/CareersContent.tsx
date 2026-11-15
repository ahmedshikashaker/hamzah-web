"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { BrandMark } from "@/components/brand/BrandMark";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { Button } from "@/components/ui/Button";
import { GridCrosshair } from "@/components/ui/GridCrosshair";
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
        [position.title, position.department, position.location, position.type]
          .join(" ")
          .toLowerCase()
          .includes(needle),
      )
    : positions;

  return (
    <>
      <section aria-labelledby="openings-title">
        <div className="shell">
          <div className="relative border-x border-b border-line bg-canvas">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            <div className="flex flex-col gap-6 border-b border-line p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between lg:p-14">
              <div>
                <Reveal distance={12}>
                  <Eyebrow index="01">{copy.openPositionsBadge}</Eyebrow>
                </Reveal>
                <Reveal delay={0.06}>
                  <h2 id="openings-title" className="display-2 mt-4 text-ink">
                    {copy.currentOpenings}
                    {positions.length > 0 ? (
                      <span className="ms-3 align-top font-mono text-base font-medium text-muted">
                        [{positions.length}]
                      </span>
                    ) : null}
                  </h2>
                </Reveal>
              </div>

              {positions.length > 0 ? (
                <Reveal delay={0.1} className="w-full max-w-md">
                  <label className="relative block">
                    <span className="sr-only">{copy.searchPlaceholder}</span>
                    <SearchIcon
                      size={16}
                      className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <input
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder={copy.searchPlaceholder}
                      className="h-11 w-full rounded-[2px] border border-line bg-surface ps-11 pe-4 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-ink focus:outline-none"
                    />
                  </label>
                </Reveal>
              ) : null}
            </div>

            {positions.length === 0 ? (
              <Reveal distance={20}>
                <div className="relative overflow-hidden bg-surface p-6 sm:p-10 lg:p-14">
                  <BrandMark
                    variant="outline"
                    strokeWidth={1}
                    className="pointer-events-none absolute -bottom-16 -end-10 w-[340px] max-w-none text-ink/[0.04] rtl:-scale-x-100"
                  />
                  <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-5">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[2px] border border-line bg-canvas text-ink">
                        <BriefcaseIcon size={22} />
                      </span>
                      <div>
                        <h3 className="text-2xl font-bold tracking-[-0.02em] text-ink">
                          {copy.noOpenPositions}
                        </h3>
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
              <ul className="divide-y divide-line">
                <AnimatePresence initial={false}>
                  {filtered.map((position) => (
                    <m.li
                      key={position.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    >
                      <a
                        href={position.applyHref}
                        className="group grid gap-3 bg-canvas px-6 py-6 transition-colors hover:bg-surface sm:grid-cols-12 sm:items-center sm:px-10 lg:px-14"
                      >
                        <span className="text-lg font-bold text-ink sm:col-span-5">
                          {position.title}
                        </span>
                        <span className="font-mono text-xs uppercase text-muted sm:col-span-3">
                          {position.department}
                        </span>
                        <span className="font-mono text-xs text-muted sm:col-span-3">
                          {position.location} · {position.type}
                        </span>
                        <ArrowUpRightIcon
                          size={16}
                          className="text-muted transition-colors group-hover:text-ink sm:col-span-1 sm:justify-self-end rtl:-scale-x-100"
                        />
                      </a>
                    </m.li>
                  ))}
                </AnimatePresence>
                {filtered.length === 0 ? (
                  <li className="p-10 text-center font-mono text-sm text-muted">{copy.noResults}</li>
                ) : null}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="why-join-title">
        <div className="shell">
          <div className="relative border-x border-b border-line bg-canvas-2">
            <GridCrosshair position="bottom-left" />
            <GridCrosshair position="bottom-right" />

            <div className="border-b border-line p-6 sm:p-10 lg:p-14">
              <Reveal distance={12}>
                <Eyebrow index="02">{copy.whyJoinBadge}</Eyebrow>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 id="why-join-title" className="display-2 mt-4 max-w-3xl text-ink">
                  {copy.whyJoinTitle}
                </h2>
              </Reveal>
            </div>

            <Stagger className="grid gap-px bg-line sm:grid-cols-2" stagger={0.06}>
              {benefits.map((benefit, i) => (
                <StaggerItem key={benefit.title} className="group bg-canvas p-6 transition-colors hover:bg-surface sm:p-10 lg:p-12">
                  <div className="flex items-center justify-between border-b border-line pb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-canvas-2 text-ink transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                      <Icon name={benefit.icon} size={20} />
                    </span>
                    <span className="font-mono text-xs font-bold text-accent-text tabular">[0{i + 1}]</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-ink sm:text-2xl">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    {benefit.description}
                  </p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>
    </>
  );
}
