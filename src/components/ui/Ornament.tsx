import React from "react";
import { cn } from "@/lib/utils";

/**
 * Handcrafted Indian Royal Architectural & Floral Flourishes
 * Strictly NO emojis or generic AI blobs: pure bespoke SVG geometry.
 */

export function RoyalFlourish({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 py-2", className)}>
      <div className="h-[1px] w-12 bg-gradient-to-r from-transparent via-gold-400 to-gold-600" />
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gold-500"
      >
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="currentColor"
          fillOpacity="0.8"
        />
        <circle cx="12" cy="12" r="2.5" fill="#FAF7EE" />
      </svg>
      <div className="h-[1px] w-12 bg-gradient-to-l from-transparent via-gold-400 to-gold-600" />
    </div>
  );
}

export function MandapArchOrnament({ className }: { className?: string }) {
  return (
    <div className={cn("w-full flex items-center justify-center my-3", className)}>
      <svg
        width="140"
        height="20"
        viewBox="0 0 140 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-gold-500/70"
      >
        <path
          d="M0 10C35 10 50 1 70 1C90 1 105 10 140 10"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M20 15C45 15 55 5 70 5C85 5 95 15 120 15"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="2 2"
        />
        <circle cx="70" cy="1" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function CornerOrnament({
  position = "top-left",
  className,
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const rotation = {
    "top-left": "",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  }[position];

  return (
    <div
      className={cn(
        "absolute w-6 h-6 pointer-events-none text-gold-500/60",
        rotation,
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d="M1 23V5C1 2.79086 2.79086 1 5 1H23"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M5 23V8C5 6.34315 6.34315 5 8 5H23"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
      </svg>
    </div>
  );
}
