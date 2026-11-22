import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        // Royal crimson primary
        default:
          "bg-crimson-700 text-ivory-100 hover:bg-crimson-800 shadow-md hover:shadow-lg border border-crimson-600/30",
        // Antique gold secondary
        gold:
          "bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-ink-900 font-semibold hover:from-gold-500 hover:to-gold-400 shadow-md hover:shadow-gold-500/20 border border-gold-400/40",
        // Handcrafted gold outline
        outline:
          "border border-gold-500/60 bg-transparent text-ink-800 hover:bg-gold-50 hover:text-ink-900 hover:border-gold-600",
        // Subtle ivory ghost
        ghost:
          "text-ink-700 hover:bg-ivory-200 hover:text-ink-900",
        // Rich dark button
        dark:
          "bg-ink-800 text-ivory-100 hover:bg-ink-900 border border-ink-700 shadow-sm",
        // WhatsApp emerald
        whatsapp:
          "bg-[#25D366] text-white hover:bg-[#20BA5A] shadow-md hover:shadow-green-500/20 font-medium",
      },
      size: {
        default: "h-11 px-5 py-2.5 rounded-sm",
        sm: "h-9 px-3.5 text-xs rounded-sm",
        lg: "h-13 px-8 py-3.5 text-base rounded-sm tracking-wide",
        icon: "h-10 w-10 rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
