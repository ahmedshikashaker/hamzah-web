"use client";

import { ReactNode, useId } from "react";

export const controlClasses =
  "peer w-full rounded-xl border border-line bg-surface-2 px-4 text-[0.95rem] text-ink placeholder:text-muted/70 transition-[border-color,box-shadow,background-color] duration-200 hover:border-line-strong focus:border-primary focus:bg-surface focus:outline-none focus:ring-4 focus:ring-primary/15 aria-[invalid=true]:border-red-500/70 aria-[invalid=true]:focus:ring-red-500/15";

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
        <label htmlFor={id} className="text-[0.8rem] font-semibold text-ink-2">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400">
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
