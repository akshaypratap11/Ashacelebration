import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "gold" | "crimson" | "outline" | "forest";
}

export function Badge({
  children,
  className,
  variant = "gold",
  ...props
}: BadgeProps) {
  const variantStyles = {
    gold: "bg-gold-50 text-gold-800 border-gold-300/80 shadow-xs",
    crimson: "bg-crimson-50 text-crimson-800 border-crimson-200 shadow-xs",
    outline: "bg-transparent text-ink-700 border-ink-200",
    forest: "bg-forest-50 text-forest-800 border-forest-200 shadow-xs",
  }[variant];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-semibold tracking-wider uppercase border",
        variantStyles,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
