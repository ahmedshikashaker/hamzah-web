"use client";

interface HeroShowreelTriggerProps {
  label: string;
}

export function HeroShowreelTrigger({ label }: HeroShowreelTriggerProps) {
  const handleTrigger = () => {
    window.dispatchEvent(new CustomEvent("open-hamzah-showreel"));
  };

  return (
    <button
      type="button"
      onClick={handleTrigger}
      className="group inline-flex h-12 items-center gap-3 rounded-[2px] border border-line-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:bg-surface-2"
    >
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-[2px] bg-primary text-on-primary">
        <svg width="9" height="9" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          <path d="M3 2l7 4-7 4V2z" />
        </svg>
      </span>
      <span>{label}</span>
      <span className="font-mono text-[11px] font-bold text-accent-text">01:25</span>
    </button>
  );
}
