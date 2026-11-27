"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Locale } from "@/content/site";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  items: Array<{ id: string; src: string; alt: { en: string; hi: string } }>;
  onNavigate: (index: number) => void;
  locale: Locale;
}

export function Lightbox({
  isOpen,
  onClose,
  currentIndex,
  items,
  onNavigate,
  locale,
}: LightboxProps) {
  const currentItem = items[currentIndex];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onNavigate((currentIndex + 1) % items.length);
      }
    },
    [isOpen, currentIndex, items.length, onClose, onNavigate]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !currentItem) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image Lightbox"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md animate-in fade-in duration-200"
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-black focus:outline-none"
        aria-label="Close lightbox"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Prev button */}
      {items.length > 1 && (
        <button
          onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-50 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-black focus:outline-none"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      {/* Next button */}
      {items.length > 1 && (
        <button
          onClick={() => onNavigate((currentIndex + 1) % items.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-50 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-black focus:outline-none"
          aria-label="Next image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      {/* Main Image Container */}
      <div className="relative max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl">
        <div className="relative h-[65vh] w-[85vw] max-w-4xl sm:h-[75vh]">
          {currentItem.src ? (
            <Image
              src={currentItem.src}
              alt={currentItem.alt[locale] || currentItem.alt.en}
              fill
              unoptimized={currentItem.src.startsWith("http")}
              className="object-contain"
              sizes="90vw"
              priority
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#FAF5EC]/10 text-white/60">
              <span>{currentItem.alt[locale] || currentItem.alt.en}</span>
            </div>
          )}
        </div>

        {/* Caption & Counter */}
        <div className="mt-3 flex items-center justify-between text-xs text-white/80">
          <span>{currentItem.alt[locale] || currentItem.alt.en}</span>
          <span className="font-mono">
            {currentIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
