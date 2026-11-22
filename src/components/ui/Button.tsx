import * as React from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "dark"
  | "outline"
  | "light"
  | "primary"
  | "default"
  | "gold"
  | "secondary"
  | "ghost"
  | "link"
  | "whatsapp";

export type ButtonSize = "default" | "sm" | "lg" | "icon" | "link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: ButtonVariant;
  arrow?: boolean;
  withArrow?: boolean;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  // New 3-variable design system variants
  dark: "bg-brand text-white hover:bg-black",
  outline: "border border-brand/80 text-brand hover:bg-brand hover:text-white",
  light: "bg-white text-brand hover:bg-brand-soft",

  // Aliases for seamless backwards compatibility
  primary: "bg-brand text-white hover:bg-black",
  default: "bg-brand text-white hover:bg-black",
  gold: "bg-accent text-brand hover:brightness-105",
  secondary: "bg-brand-soft text-brand hover:bg-white border border-brand/20",
  ghost: "bg-transparent text-brand hover:bg-brand-soft/60 border-0",
  link: "bg-transparent text-brand hover:underline p-0 min-h-0",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#20BA5A]",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "min-h-12 px-7 text-[15px]",
  sm: "min-h-10 px-5 text-xs",
  lg: "min-h-14 px-9 text-base",
  icon: "min-h-11 w-11 p-0",
  link: "min-h-0 p-0",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      href,
      children,
      variant = "dark",
      arrow,
      withArrow,
      size = "default",
      className = "",
      ...props
    },
    ref
  ) => {
    // Links default to arrow = true per user spec; native button actions (forms/modals) default to false
    const showArrow =
      arrow !== undefined
        ? arrow
        : withArrow !== undefined
        ? withArrow
        : Boolean(href) && variant !== "ghost";

    const v = variantStyles[variant] || variantStyles.dark;
    const s = sizeStyles[size] || sizeStyles.default;

    const baseClasses = cn(
      "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.99] select-none",
      s,
      v,
      className
    );

    const content = (
      <>
        <span>{children}</span>
        {showArrow && (
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1 shrink-0" />
        )}
      </>
    );

    if (href) {
      const isExternal =
        href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");

      if (isExternal) {
        return (
          <a
            href={href}
            className={baseClasses}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {content}
          </a>
        );
      }

      return (
        <Link href={href} className={baseClasses}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={baseClasses} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
