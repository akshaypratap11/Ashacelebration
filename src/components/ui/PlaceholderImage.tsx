import React from "react";
import { cn } from "@/lib/utils";

interface PlaceholderImageProps {
  label: string;
  sublabel?: string;
  className?: string;
  aspectRatio?: string;
  ratio?: string;
}

export function PlaceholderImage({
  label,
  sublabel = "Image to be provided",
  className,
  aspectRatio,
  ratio,
}: PlaceholderImageProps) {
  const resolvedRatio = ratio
    ? ratio.startsWith("aspect-")
      ? ratio
      : `aspect-[${ratio}]`
    : aspectRatio || "aspect-[16/10]";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-ivory-dark/50 flex flex-col items-center justify-center p-6 pb-12 text-center select-none group",
        resolvedRatio,
        className
      )}
      role="img"
      aria-label={label}
    >
      {/* Minimal clean camera icon without box border, positioned in upper center */}
      <div className="w-8 h-8 flex items-center justify-center text-gold/75 mb-1.5 transition-transform duration-500 group-hover:scale-105">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      </div>

      <span className="font-serif text-xs sm:text-sm text-maroon/80 font-normal tracking-wider uppercase max-w-xs leading-snug">
        {label}
      </span>
      {sublabel && (
        <span className="text-[10px] text-ink/40 tracking-[0.18em] uppercase mt-0.5 font-medium">
          {sublabel}
        </span>
      )}
    </div>
  );
}
