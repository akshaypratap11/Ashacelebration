"use client";

import React, { useTransition } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const toggleLanguage = (nextLocale: "en" | "hi") => {
    if (nextLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="inline-flex items-center rounded-full border border-gold-400/40 bg-ivory-100/90 p-0.5 text-xs font-semibold shadow-xs">
      <button
        onClick={() => toggleLanguage("en")}
        disabled={isPending}
        className={`px-2.5 py-1 rounded-full transition-all duration-200 ${
          locale === "en"
            ? "bg-crimson-700 text-ivory-100 shadow-xs"
            : "text-ink-600 hover:text-ink-900"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => toggleLanguage("hi")}
        disabled={isPending}
        className={`px-2.5 py-1 rounded-full font-hindi transition-all duration-200 ${
          locale === "hi"
            ? "bg-crimson-700 text-ivory-100 shadow-xs"
            : "text-ink-600 hover:text-ink-900"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
