"use client";

import { useRef, useState } from "react";

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel: string;
}

/** Copies a contact detail and says so, briefly. */
export function CopyButton({ value, label, copiedLabel }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  return (
    <button
      type="button"
      className="text-[0.78rem] font-semibold text-soft underline decoration-line underline-offset-4 transition-colors duration-300 hover:text-fg"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 1800);
        } catch {
          // Clipboard unavailable: the address is still selectable on the page.
        }
      }}
    >
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </button>
  );
}
