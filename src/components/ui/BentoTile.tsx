import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface BentoTileProps {
  className?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  onClickAction?: () => void;
  actionLabel?: string;
  aspectRatio?: "tall" | "medium" | "compact" | "auto";
  badge?: string;
  children?: React.ReactNode;
}

export function BentoTile({
  className = "",
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt = "",
  onClickAction,
  actionLabel,
  badge,
  children,
}: BentoTileProps) {
  return (
    <div
      onClick={onClickAction}
      className={`group relative overflow-hidden rounded-[28px] border border-black/10 bg-white transition-all duration-300 ${
        onClickAction ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Background image if provided with subtle flat tonal wash */}
      {imageSrc ? (
        <div className="absolute inset-0 z-0">
          <Image
            src={imageSrc}
            alt={imageAlt || title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </div>
      ) : null}

      {/* Content wrapper */}
      <div
        className={`relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 ${
          imageSrc ? "text-white" : "text-ink"
        }`}
      >
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            {badge && (
              <span className="mb-2 inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-medium tracking-wide backdrop-blur-md">
                {badge}
              </span>
            )}
            {eyebrow && (
              <p
                className={`text-xs font-semibold uppercase tracking-[0.2em] ${
                  imageSrc ? "text-white/75" : "text-[#b8893b]"
                }`}
              >
                {eyebrow}
              </p>
            )}
            <h3
              className={`font-serif text-2xl sm:text-3xl font-semibold leading-tight mt-1 ${
                imageSrc ? "text-white" : "text-ink"
              }`}
            >
              {title}
            </h3>
          </div>

          {onClickAction && (
            <div
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                imageSrc
                  ? "border-white/30 bg-white/10 text-white group-hover:border-white group-hover:bg-white group-hover:text-[#3e0c16]"
                  : "border-black/15 bg-[#FAF5EC] text-ink group-hover:border-[#3e0c16] group-hover:bg-[#3e0c16] group-hover:text-white"
              }`}
              aria-label={actionLabel || `Explore ${title}`}
            >
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
            </div>
          )}
        </div>

        {/* Custom children or description */}
        {children ? (
          <div className="my-auto py-2">{children}</div>
        ) : null}

        {/* Bottom description */}
        {description && (
          <div className="mt-4">
            <p
              className={`text-sm leading-relaxed ${
                imageSrc ? "text-white/85" : "text-ink/75"
              }`}
            >
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
