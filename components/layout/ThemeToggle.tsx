"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => true;

interface ThemeToggleProps {
  labels: { switchToLight: string; switchToDark: string };
  tone?: "default" | "inverse";
  className?: string;
}

export function ThemeToggle({ labels, tone = "default", className = "" }: ThemeToggleProps) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const reduceMotion = useReducedMotion();

  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    const apply = () => {
      root.classList.toggle("dark", next);
      root.style.colorScheme = next ? "dark" : "light";
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        /* ignore */
      }
    };

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 600, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
  };

  const skin =
    tone === "inverse"
      ? "border-[#2f213f] bg-[#170f20] text-[#c8b8da] hover:border-[#ffb951] hover:text-[#ffb951]"
      : "border-line bg-surface text-ink-2 hover:border-primary hover:text-accent-text";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? labels.switchToLight : labels.switchToDark}
      title={isDark ? labels.switchToLight : labels.switchToDark}
      className={`relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-[2px] border transition-colors duration-200 ${skin} ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={isDark ? "sun" : "moon"}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.25 }}
          className="inline-flex"
        >
          {isDark ? <SunIcon size={15} /> : <MoonIcon size={15} />}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
