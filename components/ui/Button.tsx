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
  icon?: ReactNode;
  arrow?: boolean;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
}

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-[2px] font-semibold tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "border border-primary bg-primary text-on-primary hover:border-primary-hover hover:bg-primary-hover",
  gold: "border border-gold-400 bg-gold-400 text-night-900 hover:border-gold-300 hover:bg-gold-300",
  outline: "border border-line-strong bg-transparent text-ink hover:border-primary hover:bg-surface-2",
  ghost: "border border-transparent text-ink-2 hover:bg-surface-2 hover:text-ink",
  light: "border border-gold-400 bg-gold-400 text-night-900 hover:border-gold-300 hover:bg-gold-300",
  "outline-light": "border border-[#493460] bg-[#1d1427] text-white hover:border-lavender-400 hover:bg-[#261b34]",
  link: "px-0 text-accent-text underline-offset-[6px] hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-xs uppercase font-mono tracking-wider",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-7 text-[0.94rem]",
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
  const classes = `${base} ${variants[variant]} ${variant === "link" ? "h-auto text-sm" : sizes[size]} ${className}`;

  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
      {arrow ? (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1">
          <ArrowRightIcon size={16} />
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
