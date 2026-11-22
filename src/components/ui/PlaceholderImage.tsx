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
        "relative w-full overflow-hidden rounded-sm bg-[#FAF7EE] border border-[#DEC272]/70 flex flex-col items-center justify-center p-6 text-center select-none shadow-xs group",
        resolvedRatio,
        className
      )}
      role="img"
      aria-label={label}
    >
      {/* Corner accents */}
      <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-gold-500/60 pointer-events-none" />
      <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-gold-500/60 pointer-events-none" />
      <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-gold-500/60 pointer-events-none" />
      <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-gold-500/60 pointer-events-none" />

      {/* Decorative center camera/frame icon */}
      <div className="w-10 h-10 rounded-full border border-gold-400/50 bg-white/60 flex items-center justify-center text-gold-600 mb-2.5 shadow-2xs group-hover:border-gold-500 transition-colors">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      </div>

      <span className="font-heading text-sm sm:text-base font-bold text-ink-900 tracking-wide max-w-xs leading-snug">
        {label}
      </span>
      {sublabel && (
        <span className="text-[11px] text-ink-500 tracking-wider uppercase mt-1 font-medium">
          {sublabel}
        </span>
      )}
    </div>
  );
}
