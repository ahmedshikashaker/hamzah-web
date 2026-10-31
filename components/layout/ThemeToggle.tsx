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
const getServerSnapshot = () => false;

interface ThemeToggleProps {
  labels: { switchToLight: string; switchToDark: string };
  tone?: "default" | "inverse";
  className?: string;
}

/** Theme switch with a circular reveal (View Transitions) from the button itself. */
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
        /* storage unavailable — theme still applies for this visit */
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
          { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        /* transition skipped by the browser */
      });
  };

  const skin =
    tone === "inverse"
      ? "border-white/15 text-white/80 hover:border-white/35 hover:text-white"
      : "border-line text-ink-2 hover:border-line-strong hover:text-ink hover:bg-surface";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? labels.switchToLight : labels.switchToDark}
      title={isDark ? labels.switchToLight : labels.switchToDark}
      className={`relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border transition-colors duration-300 ${skin} ${className}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={isDark ? "sun" : "moon"}
          initial={{ opacity: 0, rotate: -90, scale: 0.4 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.4 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex"
        >
          {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
