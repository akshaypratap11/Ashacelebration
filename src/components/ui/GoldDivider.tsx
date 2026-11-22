import React from "react";
import { cn } from "@/lib/utils";

interface GoldDividerProps {
  className?: string;
  dark?: boolean;
}

export function GoldDivider({ className, dark = false }: GoldDividerProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-3 w-full py-2 my-2 select-none",
        className
      )}
      role="separator"
      aria-orientation="horizontal"
    >
      <div
        className={cn(
          "h-[1px] w-12 sm:w-16",
          dark
            ? "bg-gradient-to-r from-transparent to-gold/40"
            : "bg-gradient-to-r from-transparent to-gold/50"
        )}
      />
      <span className="text-[10px] text-gold transform rotate-45 select-none leading-none">
        ◆
      </span>
      <div
        className={cn(
          "h-[1px] w-12 sm:w-16",
          dark
            ? "bg-gradient-to-l from-transparent to-gold/40"
            : "bg-gradient-to-l from-transparent to-gold/50"
        )}
      />
    </div>
  );
}
