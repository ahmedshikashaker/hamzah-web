"use client";

import { useState } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowRightIcon, ArrowUpRightIcon, Icon } from "@/components/ui/icons";

export interface ShowcaseService {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  href: string;
}

interface ServicesShowcaseProps {
  services: ShowcaseService[];
  exploreLabel: string;
}

/**
 * Desktop: expanding panels — hover or focus opens a service in place.
 * Smaller screens: a calm card grid with every detail visible.
 */
export function ServicesShowcase({ services, exploreLabel }: ServicesShowcaseProps) {
  const [active, setActive] = useState(0);

  return (
    <>
      <Reveal className="hidden h-[520px] gap-3 lg:flex" distance={32}>
        {services.map((service, i) => {
          const isActive = i === active;
          return (
            <Link
              key={service.id}
              href={service.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={{ flexBasis: 0 }}
              className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[28px] border p-7 transition-[flex-grow,border-color,box-shadow] duration-700 ease-[var(--ease-out-expo)] xl:p-8 ${
                isActive ? "grow-[2.7] border-transparent text-white shadow-float" : "grow border-line bg-surface text-ink hover:border-line-strong"
              }`}
            >
              <span
                aria-hidden="true"
                className={`bg-brand-card absolute inset-0 transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-0"}`}
              />
              <span
                aria-hidden="true"
                className={`grid-lines-light mask-radial absolute inset-0 transition-opacity duration-700 ${isActive ? "opacity-70" : "opacity-0"}`}
              />

              <div className="relative flex items-start justify-between gap-3">
                <span className={`font-mono text-sm transition-colors duration-500 ${isActive ? "text-gold-300" : "text-muted"}`}>
                  0{i + 1}
                </span>
                <span
                  className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500 ${
                    isActive ? "bg-white/10 text-gold-300" : "bg-plum-700/[0.06] text-accent-text dark:bg-white/[0.06]"
                  }`}
                >
                  <Icon name={service.icon} size={24} />
                </span>
              </div>

              <div className="relative mt-auto">
                <h3 className="text-[1.45rem] font-bold leading-tight tracking-[-0.025em] xl:text-[1.6rem]">{service.title}</h3>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-out-expo)] ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-w-[340px] overflow-hidden">
                    <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-white/75">{service.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-white/[0.08] px-3 py-1 text-xs font-medium text-white/85 ring-1 ring-inset ring-white/10"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-300">
                      {exploreLabel}
                      <ArrowRightIcon size={16} className="transition-transform duration-500 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </Reveal>

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:hidden" stagger={0.07}>
        {services.map((service, i) => (
          <StaggerItem key={service.id} className="h-full">
            <Link
              href={service.href}
              className="group flex h-full flex-col rounded-[26px] border border-line bg-surface p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-line-strong hover:shadow-lift sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-plum-700/[0.06] text-accent-text dark:bg-white/[0.06]">
                  <Icon name={service.icon} size={24} />
                </span>
                <span className="font-mono text-sm text-muted">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-xl font-bold tracking-[-0.02em] text-ink">{service.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {service.tags.slice(0, 3).map((tag) => (
                  <li key={tag} className="rounded-full bg-ink/[0.05] px-2.5 py-1 text-xs font-medium text-ink-2 ring-1 ring-inset ring-line">
                    {tag}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent-text">
                {exploreLabel}
                <ArrowUpRightIcon size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </>
  );
}
