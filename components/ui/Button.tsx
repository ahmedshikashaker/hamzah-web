import Link from "next/link";
import { ComponentProps, ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";

type Variant = "primary" | "gold" | "outline" | "ghost" | "light" | "outline-light" | "link";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends Omit<ComponentProps<"button">, "ref" | "onClick"> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  href?: string;
  className?: string;
  /** Leading/trailing custom icon. */
  icon?: ReactNode;
  /** Trailing arrow that nudges forward on hover (mirrored in RTL). */
  arrow?: boolean;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] focus-visible:outline-2 focus-visible:outline-offset-[3px] disabled:pointer-events-none disabled:opacity-55 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "btn-sheen overflow-hidden bg-primary text-on-primary shadow-[0_10px_30px_-12px_rgba(74,31,110,0.65)] hover:bg-primary-hover dark:shadow-[0_10px_34px_-12px_rgba(255,185,81,0.55)]",
  gold: "btn-sheen overflow-hidden bg-gold-400 text-night-900 shadow-[0_12px_34px_-14px_rgba(255,185,81,0.75)] hover:bg-gold-300",
  outline: "border border-line-strong bg-transparent text-ink hover:border-ink/35 hover:bg-surface",
  ghost: "text-ink-2 hover:bg-ink/[0.06] hover:text-ink",
  light: "btn-sheen overflow-hidden bg-white text-night-900 hover:bg-gold-100",
  "outline-light": "border border-white/25 text-white hover:border-white/50 hover:bg-white/[0.08]",
  link: "rounded-md px-0 text-accent-text hover:text-ink underline-offset-[6px] hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-[3.25rem] px-7 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  children,
  href,
  className = "",
  icon,
  arrow = false,
  external = false,
  type = "button",
  onClick,
  ...props
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${variant === "link" ? "h-auto text-[0.95rem]" : sizes[size]} ${className}`;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      {icon ? <span className="relative z-10 inline-flex shrink-0">{icon}</span> : null}
      {arrow ? (
        <span className="relative z-10 inline-flex shrink-0 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1">
          <ArrowRightIcon size={18} />
        </span>
      ) : null}
    </>
  );

  if (href) {
    if (external || /^(mailto:|tel:|https?:)/.test(href)) {
      return (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {content}
    </button>
  );
}
