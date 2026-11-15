"use client";

import { ReactNode, useId } from "react";

export const controlClasses =
  "peer w-full rounded-[2px] border border-line bg-canvas px-4 text-[0.95rem] text-ink placeholder:text-muted/70 transition-[border-color,background-color] duration-200 hover:border-line-strong focus:border-ink focus:bg-surface focus:outline-none aria-[invalid=true]:border-red-500/80";

interface FieldShellProps {
  id: string;
  label?: string;
  error?: string;
  children: ReactNode;
}

export function FieldShell({ id, label, error, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      {label ? (
        <label htmlFor={id} className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-2">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1.5 font-mono text-xs font-medium text-red-600 dark:text-red-400">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
          </svg>
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Stable id for a field: explicit id wins, otherwise React's useId. */
export function useFieldId(explicit?: string) {
  const generated = useId();
  return explicit ?? `field-${generated.replace(/[^a-zA-Z0-9-_]/g, "")}`;
}
