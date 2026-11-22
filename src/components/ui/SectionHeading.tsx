import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  italicAccent?: string;
  intro?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  italicAccent,
  intro,
  align = "center",
  className,
  dark = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "space-y-3.5 max-w-2xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="block text-eyebrow font-medium text-gold uppercase tracking-[0.22em]">
          {eyebrow}
        </span>
      )}

      <h2
        className={cn(
          "text-h2 font-heading font-normal tracking-tight",
          dark ? "text-ivory" : "text-ink"
        )}
      >
        <span>{title}</span>
        {italicAccent && (
          <span className="font-heading italic font-normal text-gold ml-2">
            {italicAccent}
          </span>
        )}
      </h2>

      {intro && (
        <p
          className={cn(
            "text-body font-light leading-relaxed max-w-xl",
            isCenter && "mx-auto",
            dark ? "text-ivory-dark/80" : "text-ink/75"
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
