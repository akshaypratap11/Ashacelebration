"use client";

import { useEffect } from "react";
import { X, ShieldCheck } from "lucide-react";
import { privacyPolicy, site, type Locale } from "@/content/site";

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
}

export function PrivacyModal({ isOpen, onClose, locale }: PrivacyModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-lg rounded-[28px] border border-black/10 bg-[#FAF5EC] p-6 sm:p-8 shadow-none">
        <div className="flex items-center justify-between pb-4 border-b border-black/10">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#3e0c16]/10 text-[#3e0c16]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 id="privacy-title" className="font-serif text-xl sm:text-2xl font-semibold text-ink">
              {privacyPolicy.title[locale]}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-ink/70 hover:bg-black/5 hover:text-ink transition"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-ink/80 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
          <p>{privacyPolicy.body[locale]}</p>
          <div className="rounded-xl border border-black/10 bg-white p-4 text-xs space-y-1.5">
            <p className="font-semibold text-ink">
              {locale === "hi" ? "डेटा प्रबंधन संपर्क:" : "Data Controller Contact:"}
            </p>
            <p className="text-ink/70">{site.name}</p>
            <p className="text-ink/70">{site.address[locale]}</p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-black/10 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-full bg-[#3e0c16] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5B1220]"
          >
            {locale === "hi" ? "समझ गया" : "Understood"}
          </button>
        </div>
      </div>
    </div>
  );
}
