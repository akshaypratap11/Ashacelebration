import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/routing";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:pointer-events-none disabled:opacity-40 min-h-[44px] rounded-[2px] active:scale-[0.99] select-none",
  {
    variants: {
      variant: {
        // Maroon primary with gold hover feedback
        primary:
          "bg-maroon text-ivory hover:bg-maroon-dark border border-maroon hover:border-maroon-dark shadow-xs",
        default:
          "bg-maroon text-ivory hover:bg-maroon-dark border border-maroon hover:border-maroon-dark shadow-xs",
        // Gold hairline outline
        outline:
          "border border-gold/60 bg-transparent text-ink hover:bg-gold-pale/40 hover:border-gold hover:text-maroon-dark",
        // Link style with animated arrow and gold underline slide
        link:
          "bg-transparent text-ink hover:text-maroon-dark p-0 min-h-[44px] h-auto border-0 group relative hover-gold-underline",
        // Soft ivory secondary for contrast
        secondary:
          "bg-ivory-dark text-ink hover:bg-gold-pale/50 border border-gold/30",
        // Ghost / transparent
        ghost:
          "bg-transparent text-ink hover:bg-gold-pale/40 border-0",
        // Gold accent variant
        gold:
          "bg-gold text-maroon-dark hover:bg-gold-light border border-gold shadow-xs font-semibold",
        // Crimson / maroon alias
        crimson:
          "bg-maroon text-ivory hover:bg-maroon-dark border border-maroon hover:border-maroon-dark shadow-xs",
        // WhatsApp emerald
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#20BA5A] border border-[#20BA5A] shadow-xs",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-10 px-4 text-[11px]",
        lg: "h-12 px-8 text-xs tracking-[0.16em]",
        link: "p-0 h-auto",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  withArrow?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, withArrow, href, children, ...props }, ref) => {
    const content = (
      <>
        <span>{children}</span>
        {(withArrow || variant === "link") && (
          <ArrowRight className="w-3.5 h-3.5 ml-2 transition-transform duration-300 group-hover:translate-x-1 shrink-0 text-gold" />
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
            className={cn(buttonVariants({ variant, size, className }))}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {content}
          </a>
        );
      }

      return (
        <Link href={href} className={cn(buttonVariants({ variant, size, className }))}>
          {content}
        </Link>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {content}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
